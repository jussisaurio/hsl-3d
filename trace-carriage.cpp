// Offline light transport for the Sm5 cabin. Input is a stream of floats
// generated from the same unbent triangle mesh the browser instantiates.
#include <algorithm>
#include <atomic>
#include <cmath>
#include <fstream>
#include <thread>
#include <vector>
#include <cstdio>
using namespace std;
struct Vec {
 float x,y,z;
 float operator[](int i) const{return i==0?x:i==1?y:z;}
 Vec operator+(Vec b)const{return {x+b.x,y+b.y,z+b.z};}
 Vec operator-(Vec b)const{return {x-b.x,y-b.y,z-b.z};}
 Vec operator*(float s)const{return {x*s,y*s,z*s};}
 float dot(Vec b)const{return x*b.x+y*b.y+z*b.z;}
 Vec cross(Vec b)const{return {y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x};}
 Vec unit()const{return *this*(1.f/sqrtf(max(1.e-16f,dot(*this))));}
};
struct RackSlots {float edge,frequency,halfGap;} rack;
struct Face {Vec a,b,c; float albedo,slotted; Vec mean()const{return (a+b+c)*(1.f/3);}};
static_assert(sizeof(Face)==11*sizeof(float));
struct Bounds{
 Vec lo{100,100,100},hi{-100,-100,-100};
 int start,end,left=-1,right=-1;
 void add(Vec p){
   lo={min(lo.x,p.x),min(lo.y,p.y),min(lo.z,p.z)};
   hi={max(hi.x,p.x),max(hi.y,p.y),max(hi.z,p.z)};
 }
};
vector<Face> faces;
vector<Bounds> nodes;
int build(int start,int end){
 int i=nodes.size();
 nodes.emplace_back();
 Bounds b; b.start=start;b.end=end;
 for(int k=start;k<end;k++){auto f=faces[k];b.add(f.a);b.add(f.b);b.add(f.c);}
 if(end-start>6){
   Vec d=b.hi-b.lo;
   int axis=d.x>d.y?0:1;
   if(d.z>d[axis])axis=2;
   int mid=(start+end)/2;
   nth_element(faces.begin()+start,faces.begin()+mid,faces.begin()+end,
     [axis](const Face&a,const Face&b){return a.mean()[axis]<b.mean()[axis];});
   b.left=build(start,mid);b.right=build(mid,end);
 }
 nodes[i]=b;return i;
}
float inv(float a){return abs(a)<1.e-9f?1.e9f:1.f/a;}
struct Ray {
 Vec o,d;
 float t;
 int hit=-1;
 Vec r{inv(d.x),inv(d.y),inv(d.z)};
 float entry(const Bounds& b)const{
   Vec l=b.lo-o,h=b.hi-o;
   float x=l.x*r.x,y=l.y*r.y,z=l.z*r.z,u=h.x*r.x,v=h.y*r.y,w=h.z*r.z;
   float lo=max(0.f,max(min(x,u),max(min(y,v),min(z,w))));
   float hi=min(t,min(max(x,u),min(max(y,v),max(z,w))));
   return hi>=lo?lo:100.f;
 }
 void trace(int i){
   const auto& b=nodes[i];
   if(b.left>=0){
     int l=b.left,h=b.right;
     float a=entry(nodes[l]),c=entry(nodes[h]);
     if(a>c){swap(l,h);swap(a,c);}
     if(a<t)trace(l);
     if(c<t)trace(h);
     return;
   }
   for(int k=b.start;k<b.end;k++){
     const auto& f=faces[k];
     Vec e=f.b-f.a,g=f.c-f.a,p=d.cross(g);
     float det=e.dot(p);
     if(abs(det)<1.e-10f)continue;
     Vec v=o-f.a;
     float u=v.dot(p)/det;
     if(u<0||u>1)continue;
     Vec q=v.cross(e);
     float w=d.dot(q)/det;
     if(w<0||u+w>1)continue;
     float s=g.dot(q)/det;
     if(s<.0002f||s>=t)continue;
     if(f.slotted && abs(o.x+d.x*s)<rack.edge && abs(remainderf((o.z+d.z*s)*rack.frequency-.5f,1.f))<rack.halfGap)continue;
     t=s;hit=k;
   }
 }
};
struct Vertex{Vec p,n;};
struct Chart{float x,y,w,h;Vertex v[4];};
struct Light{float sky=0,lamp=0;};
float sat(float v){return clamp(v,0.f,1.f);}
float visibility(Vec p, Vec d, float maxT){
 Ray shadow{p,d,maxT};shadow.trace(0);
 return shadow.hit<0?1.f:0.f;
}
Light shade(Vec o,Vec n,int samples){
 // A cosine hemisphere estimates proximity and sky visibility. Integrate
 // the narrow fluorescent strip separately to suppress fireflies.
 Vec u=n.cross(abs(n.y)>.9f?Vec{1,0,0}:Vec{0,1,0}).unit(),v=n.cross(u);
 float ao=0,sky=0,lamp=0,bounce=0;
 for(int i=0;i<samples;i++){
   float h=(i+.5f)/samples,a=i*2.39996323f;
   Vec d=n*sqrtf(1-h)+(u*cosf(a)+v*sinf(a))*sqrtf(h);
   Ray ray{o,d,4.2f};ray.trace(0);
   ao+=min(1.f,ray.t*(2.1f+ray.t));
   if(ray.hit<0){
     float distance=(copysignf(1.59f,d.x)-o.x)*inv(d.x);
     float y=o.y+d.y*distance;
     if(distance>0&&y>1.6f&&y<2.77f)sky+=1.f+.72f*d.y;
   }else if(ray.t>.025f){
     // Gather one diffuse rebound from the opposite lining or upholstery.
     const auto& f=faces[ray.hit];
     Vec normal=(f.b-f.a).cross(f.c-f.a).unit();
     if(normal.dot(d)>0)normal=normal*(-1.f);
     Vec p=o+d*ray.t+normal*.003f;
     Vec l=Vec{0,2.918f,p.z+1.6f*cosf(a)}-p;
     float albedo=f.albedo;
     float t=normal.dot(l);
     if(t>0)bounce+=albedo*t/(.38f+l.dot(l))*visibility(p,l,.998f);
   }
 }
 int lamps=samples/3;
 for(int i=0;i<lamps;i++){
   float dz=4.8f*((i+.5f)/lamps-.5f);
   Vec l=Vec{.073f*sinf(i*2.4f),2.919f,o.z+dz}-o;
   float cosN=n.dot(l);
   if(cosN<=0||l.y<0)continue;
   float d2=.24f+l.dot(l);
   lamp+=cosN*l.y/(d2*d2)*visibility(o,l,.999f);
 }
 ao/=samples;sky/=samples;bounce/=samples;lamp/=lamps;
 float ambient=.088f+.54f*ao;
 return {sat((ambient+1.78f*sky+.44f*bounce)*.61f),sat((ambient*.78f+1.84f*lamp+1.18f*bounce)*.65f)};
}
int main(int argc,char** argv){
 if(argc!=3)return 1;
 ifstream in(argv[1],ios::binary);
 float meta[9];in.read((char*)meta,sizeof meta);
 if(!in)return 2;
 rack={meta[6],meta[7],meta[8]};
 int width=meta[0],height=meta[1];
 const float saloonStart=meta[4],saloonEnd=meta[5];
 faces.resize(meta[2]);
 vector<Chart> charts(meta[3]);
 in.read((char*)faces.data(),faces.size()*sizeof(Face));
 in.read((char*)charts.data(),charts.size()*sizeof(Chart));
 if(!in)return 2;
 build(0,faces.size());
 vector<unsigned char> texture(width*height*2);
 atomic<int> cursor{0};
 auto bake=[&](){
   for(;;){
     int i=cursor++;
     if(i>=charts.size())break;
     const auto& c=charts[i];
     for(int y=0;y<c.h;y++)for(int x=0;x<c.w;x++){
       // Pull edge neighbourhoods inside the chart to avoid shooting from
       // the wrong side of an adjoining perpendicular face.
       float a=(x+.12f)/(c.w-.76f),b=(y+.12f)/(c.h-.76f);
       Vec p{},n{};
       for(int k=0;k<4;k++){
         float w=(k&1?a:1-a)*(k&2?b:1-b);
         p=p+c.v[k].p*w;n=n+c.v[k].n*w;
       }
       n=n.unit();
       Light l{.35f,.32f};
       if(p.y>.8f&&p.y<3.12f&&abs(p.x)<1.59f)
         l=shade(p+n*.004f,n,p.z>saloonStart&&p.z<saloonEnd?60:24);
       int index=2*((int(c.y)+y)*width+int(c.x)+x);
       texture[index]=roundf(l.sky*255);texture[index+1]=roundf(l.lamp*255);
     }
   }
 };
 vector<thread> pool;
 for(int i=0;i<6;i++)pool.emplace_back(bake);
 for(auto& thread:pool)thread.join();
 ofstream out(argv[2],ios::binary);
 out.write((char*)texture.data(),texture.size());
 return out?0:3;
}

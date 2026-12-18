"""Bake HSL's official timetable. Stream stop_times directly out of the zip."""
import array, struct, csv, datetime as dt, gzip, hashlib, io, json, pathlib, sys, zipfile
from collections import Counter

source = pathlib.Path(sys.argv[1])
dest = pathlib.Path(sys.argv[2])
with source.open('rb') as raw:
    digest = hashlib.file_digest(raw,"sha256").hexdigest()
archive = zipfile.ZipFile(source)
def table(name):
    txt = name+".txt"
    if archive.getinfo(txt).file_size > 1_800_000_000:
        raise ValueError("Unexpectedly large timetable")
    return csv.DictReader(io.TextIOWrapper(archive.open(txt), encoding="utf-8-sig"))
def unique(table, item):
    return table.setdefault(item, len(table))
def day(iso):
    return dt.date.fromisoformat(iso)
if "frequencies.txt" in archive.namelist():
    raise ValueError("Unsupported frequency service")
minima=[]
for transfer in table("transfers"):
    if any(transfer.get(k) for k in ("from_route_id", "to_route_id", "from_trip_id", "to_trip_id")):
        raise ValueError("Review route-specific transfers")
    if transfer["transfer_type"]=="2":
        minima.append([int(transfer["from_stop_id"]),int(transfer["to_stop_id"]),int(transfer["min_transfer_time"])])
        continue
    if transfer["transfer_type"] != "1" or transfer["from_stop_id"]!=transfer["to_stop_id"]:
        raise ValueError("Review updated transfer restrictions")
info = next(table("feed_info"))
start,end=day(info["feed_start_date"]),day(info["feed_end_date"])
dates=[start+dt.timedelta(days=i) for i in range((end-start).days+1)]
if not 2<=len(dates)<=100: raise ValueError("Unexpected calendar length")
services={}
for row in table("calendar"):
    weekdays=[row[s]=='1' for s in ["monday","tuesday","wednesday","thursday","friday","saturday","sunday"]]
    lo,hi=day(row["start_date"]),day(row["end_date"])
    services[row["service_id"]]={i for i,d in enumerate(dates) if lo<=d<=hi and weekdays[d.weekday()]}
for row in table("calendar_dates"):
    days=services.setdefault(row["service_id"],set())
    i=(day(row["date"])-start).days
    if 0<=i<len(dates):
        if row["exception_type"]=="1":days.add(i)
        elif row["exception_type"]=="2":days.discard(i)
        else: raise ValueError("Unsupported exception")
stops=[]
indices={}
for row in table("stops"):
    if row["location_type"] != "0": continue
    indices[row["stop_id"]]=len(stops)
    stops.append([int(row["stop_id"]),row["stop_code"],row["stop_name"],float(row["stop_lat"]),float(row["stop_lon"]),int(row["vehicle_type"])])
if len(stops) >= 65536 or len(stops) != len(indices):
    raise ValueError("Invalid stop index")
for a, b, seconds in minima:
    if str(a) not in indices or str(b) not in indices or not 0 <= seconds < 65536:
        raise ValueError("Review inter-platform transfers")
routes={row["route_id"]:row["route_short_name"] for row in table("routes")}
trips={}
groups={}
for row in table("trips"):
    service=row["service_id"]
    if services[service]:
        groups.setdefault(service,[])
        trips[row["trip_id"]]=(routes[row["route_id"]],groups[service])
print("Active trips",len(trips),"stops",len(stops),flush=True)
patterns={}
times={}
def secs(s):
    if s not in times:
        h,m,sec=map(int,s.split(':'))
        if h < 0 or not 0 <= m < 60 or not 0 <= sec < 60:
            raise ValueError("Invalid stop time")
        times[s]=h*3600+m*60+sec
    return times[s]
completed=set()
last=None
part=[]
stats=Counter()
def finish():
    if not part: return
    completed.add(last)
    line,batch=trips.pop(last)
    if len(part)<2:
        stats['single']+=1
        return
    if any(a[0]>=b[0] for a,b in zip(part,part[1:])):part.sort()
    if any(a[0]==b[0] for a,b in zip(part,part[1:])):
        raise ValueError("Duplicate stop sequence")
    offset=part[0][2]
    pattern=[line]
    previous=-1
    for seq,stop,a,d,flags in part:
        if not (previous<=a<=d): raise ValueError((last,part))
        previous=d
        pattern.extend([stop,a-offset,d-offset,flags])
    batch.append((offset,unique(patterns,tuple(pattern))))
    stats["connections"]+=len(part)-1
    stats["trips"]+=1
    stats["max"]=max(stats["max"],previous)
rows=table("stop_times")
if rows.fieldnames[:8]!=["trip_id","arrival_time","departure_time","stop_id","stop_sequence","stop_headsign","pickup_type","drop_off_type"]:raise ValueError("schema")
for row in rows.reader:
    if not row:continue
    if row[0]!=last:
        finish()
        last=row[0]
        part=[]
        if last in completed:
            raise ValueError("Non-contiguous trip")
        active=last in trips
    if not active:continue
    a,d=secs(row[1]),secs(row[2])
    if row[6] not in ("","0","1","2","3") or row[7] not in ("","0","1","2","3"):
        raise ValueError("Review boarding restrictions")
    flags=(row[6] in ("","0"))+2*(row[7] in ("","0"))
    part.append((int(row[4]),indices[row[3]],a,d,flags))
finish()
if trips:raise ValueError(("missing stop times",len(trips)))
serviceIDs=list(groups)
byDay=[[] for _ in dates]
for index,service in enumerate(serviceIDs):
    for i in services[service]:byDay[i].append(index)
masks={}
calendar=[unique(masks,tuple(ids)) for ids in byDay]
payload=dict(format=2,sha256=digest,start=start.isoformat(),end=end.isoformat(),version=info["feed_version"],
             stops=stops,minima=minima,lines=[p[0] for p in patterns],calendar=calendar,masks=list(masks),
             groupCount=len(groups), maxTime=stats["max"])
print(stats,"patterns",len(patterns),"service groups",len(groups),"masks",len(masks))
header=json.dumps(payload,separators=(',',':'),ensure_ascii=False).encode()
header+=b" "*((-len(header))%4)
with dest.open('wb') as raw, gzip.GzipFile(filename='',fileobj=raw,mode='wb',mtime=0,compresslevel=6) as out:
    out.write(struct.pack("<I",len(header)))
    out.write(header)
    def write(block):
        a=array.array('i',block)
        if sys.byteorder=='big':a.byteswap()
        out.write(struct.pack("<I",len(a)))
        out.write(a)
    for p in patterns:write(p[1:])
    for s in serviceIDs:write(item for pair in sorted(groups[s]) for item in pair)
print(dest,dest.stat().st_size,"bytes")

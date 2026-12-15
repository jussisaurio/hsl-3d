#include <CoreFoundation/CoreFoundation.h>
#include <unistd.h>
#include <stdio.h>
#include <string.h>
extern CFDictionaryRef IOReportCopyChannelsInGroup(CFStringRef,CFStringRef,int,int,int);
extern CFTypeRef IOReportCreateSubscription(void*,CFDictionaryRef,CFDictionaryRef*,uint64_t,void*);
extern CFDictionaryRef IOReportCreateSamples(CFTypeRef,CFDictionaryRef,void*);
extern CFDictionaryRef IOReportCreateSamplesDelta(CFDictionaryRef,CFDictionaryRef,void*);
extern CFStringRef IOReportChannelGetChannelName(CFDictionaryRef);
extern int IOReportStateGetCount(CFDictionaryRef);
extern CFStringRef IOReportStateGetNameForIndex(CFDictionaryRef,int);
extern int64_t IOReportStateGetResidency(CFDictionaryRef,int);
extern CFStringRef IOReportChannelGetUnitLabel(CFDictionaryRef);
extern int64_t IOReportSimpleGetIntegerValue(CFDictionaryRef,int);

// Optional macOS diagnostic only. IOReport is a private system interface.
// Refuse unknown layouts instead of interpreting them as zero energy.
typedef struct {
  CFTypeRef subscription;
  CFDictionaryRef channels, previous;
} Meter;

static int start(Meter *m, CFStringRef group, CFStringRef subgroup) {
  m->channels = IOReportCopyChannelsInGroup(group, subgroup, 0, 0, 0);
  if (!m->channels) return 0;
  CFDictionaryRef selected = NULL;
  m->subscription = IOReportCreateSubscription(NULL, m->channels, &selected, 0, NULL);
  if (selected) CFRelease(selected);
  if (!m->subscription) return 0;
  m->previous = IOReportCreateSamples(m->subscription, m->channels, NULL);
  return m->previous != NULL;
}

static CFDictionaryRef readChannel(Meter *m, CFStringRef name) {
  CFDictionaryRef next = IOReportCreateSamples(m->subscription, m->channels, NULL);
  if (!next) return NULL;
  CFDictionaryRef delta = IOReportCreateSamplesDelta(m->previous, next, NULL);
  CFRelease(m->previous);
  m->previous = next;
  if (!delta) return NULL;
  CFArrayRef rows = CFDictionaryGetValue(delta, CFSTR("IOReportChannels"));
  CFDictionaryRef result = NULL;
  for (CFIndex i = 0; rows && i < CFArrayGetCount(rows); i++) {
    CFDictionaryRef row = CFArrayGetValueAtIndex(rows, i);
    CFStringRef label = IOReportChannelGetChannelName(row);
    if (!label || !CFEqual(name, label)) continue;
    if (result) {
      CFRelease(result);
      result = NULL;
      break;
    }
    result = CFRetain(row);
  }
  CFRelease(delta);
  return result;
}

static double nowMs(void) {
  return (CFAbsoluteTimeGetCurrent() + kCFAbsoluteTimeIntervalSince1970) * 1000;
}

int main(void) {
  Meter states = {0}, energy = {0};
  if (!start(&states, CFSTR("GPU Stats"), CFSTR("GPU Performance States")) ||
      !start(&energy, CFSTR("Energy Model"), NULL)) return 1;
  double from = nowMs();
  int count = 0;
  while (1) {
    usleep(250000);
    CFDictionaryRef gpu = readChannel(&states, CFSTR("GPUPH"));
    CFDictionaryRef power = readChannel(&energy, CFSTR("GPU Energy"));
    double to = nowMs();
    if (!gpu || !power) return 2;
    CFStringRef unit = IOReportChannelGetUnitLabel(power);
    if (!unit || !CFEqual(unit, CFSTR("nJ"))) return 3;
    int n = IOReportStateGetCount(gpu);
    if (n < 2 || n > 64 || (count && count != n)) return 4;
    if (!count) {
      printf("fromMs,toMs,gpuNanojoules");
      for (int i = 0; i < n; i++) {
        char label[32], expected[32];
        CFStringRef name = IOReportStateGetNameForIndex(gpu, i);
        snprintf(expected, sizeof(expected), i ? "P%d" : "OFF", i);
        if (!name || !CFStringGetCString(name, label, sizeof(label), kCFStringEncodingUTF8)
            || strcmp(label, expected)) return 5;
        printf(",%s", label);
      }
      puts("");
      count = n;
    }
    printf("%.3f,%.3f,%lld", from, to, IOReportSimpleGetIntegerValue(power, 0));
    for (int i = 0; i < n; i++) printf(",%lld", IOReportStateGetResidency(gpu,i));
    puts("");
    fflush(stdout);
    CFRelease(gpu);
    CFRelease(power);
    from = to;
  }
}

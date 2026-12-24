# Does memory grow without end?
status: ready
priority: medium
area: performance

In the audit tour (12 places, 3 laps) the JavaScript heap was about 3 MB higher on the third lap than on the second at 11 of 12 stops, and there were 8 to 25 more graphics buffers. Texture memory stayed level. Either caches were still filling or something leaks slowly.

Done when: a tour of at least ten laps shows the heap and the buffer count level off, or the leak is found and fixed.

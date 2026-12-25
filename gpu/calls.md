# What the city asks of WebGL2

Made by `node tools/gl-calls.js`, version 06b128b6, 20 views of `tools/switch-views.js` in Chrome for Testing on a Mac: loading, 20 pictures while the camera turns, 60 at rest. Not edited by hand.

**all** counts every call of all views together, **picture** is the most in one picture of one view while the camera turns, **views** says how many views have it, or names them.

## One picture while the camera turns

| View | Passes | Draws | Of them multi draws: pieces | Pipelines | Programs changed | Draws with new uniforms | kB of uniforms, changed draws whole | kB given to uniforms | kB into buffers | Calls | Writes inside a pass |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| aerial-day | 10 | 185 | 24: 102 | 36 | 44 | 136 | 114 | 64 | 104 | 1,868 | 0 |
| aerial-dusk | 8 | 192 | 24: 101 | 40 | 50 | 141 | 116 | 66 | 109 | 1,902 | 0 |
| coast-lowsun | 10 | 150 | 30: 330 | 48 | 51 | 91 | 78 | 47 | 67 | 1,676 | 0 |
| ferry-deck | 10 | 141 | 28: 199 | 45 | 55 | 94 | 73 | 41 | 30 | 1,378 | 0 |
| forecourt-night | 10 | 176 | 29: 440 | 64 | 67 | 109 | 80 | 44 | 86 | 1,534 | 0 |
| hall | 10 | 141 | 28: 529 | 49 | 53 | 87 | 71 | 40 | 57 | 1,324 | 0 |
| harbour-day | 10 | 183 | 32: 263 | 51 | 61 | 130 | 110 | 62 | 37 | 1,888 | 0 |
| harbour-night | 9 | 194 | 32: 262 | 58 | 71 | 137 | 112 | 64 | 28 | 1,990 | 0 |
| phone-street-day | 7 | 124 | 20: 417 | 50 | 51 | 75 | 66 | 39 | 25 | 1,408 | 0 |
| rooftop-day | 10 | 188 | 33: 496 | 54 | 58 | 122 | 103 | 60 | 67 | 1,865 | 0 |
| rooftop-night | 11 | 198 | 33: 498 | 62 | 68 | 130 | 105 | 62 | 50 | 1,931 | 0 |
| rooftop-snow | 11 | 197 | 33: 502 | 61 | 69 | 129 | 105 | 62 | 60 | 1,950 | 0 |
| stop-day | 11 | 134 | 18: 414 | 45 | 50 | 87 | 71 | 41 | 50 | 1,481 | 0 |
| street-day | 9 | 165 | 31: 675 | 57 | 62 | 102 | 92 | 56 | 44 | 1,849 | 0 |
| street-dusk | 11 | 202 | 36: 696 | 69 | 74 | 118 | 95 | 58 | 35 | 1,964 | 0 |
| street-lowsun | 10 | 165 | 31: 674 | 58 | 64 | 103 | 92 | 56 | 43 | 1,835 | 0 |
| street-night | 10 | 170 | 31: 674 | 63 | 70 | 108 | 91 | 55 | 25 | 1,765 | 0 |
| street-rain | 9 | 173 | 31: 674 | 64 | 70 | 109 | 94 | 57 | 25 | 1,895 | 0 |
| street-snow | 10 | 165 | 31: 674 | 58 | 66 | 103 | 92 | 56 | 44 | 1,821 | 0 |
| tram-seat | 9 | 172 | 35: 278 | 44 | 53 | 106 | 87 | 51 | 88 | 1,759 | 0 |

At rest, one picture: aerial-day 14 draws in 9 passes, aerial-dusk 17 draws in 7 passes, coast-lowsun 153 draws in 10 passes, ferry-deck 145 draws in 10 passes, forecourt-night 176 draws in 10 passes, hall 141 draws in 10 passes, harbour-day 186 draws in 10 passes, harbour-night 198 draws in 10 passes, phone-street-day 125 draws in 10 passes, rooftop-day 186 draws in 10 passes, rooftop-night 195 draws in 10 passes, rooftop-snow 195 draws in 11 passes, stop-day 131 draws in 10 passes, street-day 167 draws in 10 passes, street-dusk 173 draws in 9 passes, street-lowsun 165 draws in 10 passes, street-night 169 draws in 9 passes, street-rain 172 draws in 10 passes, street-snow 165 draws in 10 passes, tram-seat 171 draws in 10 passes.

## The passes of the street by day, in order

| Target | Size | Begins with | Draws | Triangles | Ends with |
| --- | --- | --- | ---: | ---: | --- |
| color0:RGBA8 depth:DEPTH_COMPONENT24 x4 | 1802x1140 | clear COLOR+DEPTH+STENCIL | 157 | 656,211 | another target |
| color0:RGBA8 | 332x207 | clear COLOR+DEPTH+STENCIL | 1 | 1 | another target |
| color0:RGBA8 | 332x207 | clear COLOR+DEPTH+STENCIL | 1 | 1 | another target |
| color0:RGBA8 | 663x414 | clear COLOR+DEPTH+STENCIL | 1 | 1 | another target |
| color0:RGBA8 | 221x138 | clear COLOR+DEPTH+STENCIL | 1 | 1 | another target |
| color0:RGBA8 | 111x69 | clear COLOR+DEPTH+STENCIL | 1 | 1 | another target |
| color0:RGBA8 color1:RGBA8 color2:RGBA8 color3:RG16F | 1766x1104 | clear COLOR+DEPTH+STENCIL | 1 | 1 | another target |
| color0:RGB10_A2 | 2880x1800 | clear COLOR+DEPTH+STENCIL | 1 | 1 | another target |
| canvas | 2880x1800 | clear COLOR+DEPTH+STENCIL | 1 | 1 | the end |

## Methods

| | all | picture | views |
| --- | ---: | ---: | --- |
| uniform4fv | 3,613,362 | 434 | all |
| bindTexture | 2,834,912 | 262 | all |
| activeTexture | 2,671,224 | 250 | all |
| bindVertexArray | 1,681,256 | 162 | all |
| uniform1f | 1,104,012 | 146 | all |
| uniformMatrix4fv | 1,096,861 | 187 | all |
| useProgram | 847,341 | 74 | all |
| drawElements | 796,831 | 115 | all |
| bindBuffer | 709,852 | 51 | all |
| bufferSubData | 667,034 | 51 | all |
| drawElementsInstanced | 601,741 | 61 | all |
| disable | 558,282 | 47 | all |
| enable | 558,242 | 47 | all |
| uniform4f | 499,445 | 47 | all |
| depthMask | 409,843 | 28 | all |
| uniform1fv | 378,689 | 65 | all |
| bindFramebuffer | 330,687 | 18 | all |
| drawArrays | 324,116 | 34 | all |
| WEBGL_multi_draw.multiDrawElementsWEBGL | 317,865 | 35 | all |
| uniform2f | 206,846 | 36 | all |
| uniform3f | 201,421 | 61 | all |
| scissor | 188,525 | 12 | all |
| viewport | 169,559 | 11 | all |
| clear | 167,146 | 10 | all |
| uniform3fv | 154,032 | 20 | all |
| blendFuncSeparate | 149,996 | 19 | all |
| frontFace | 82,566 | 6 | all |
| uniform1i | 46,275 | 6 | all |
| clearColor | 44,398 | 2 | all |
| getActiveUniform | 41,709 |  | all |
| getUniformLocation | 41,709 |  | all |
| polygonOffset | 35,519 | 5 | all |
| enableVertexAttribArray | 25,978 |  | all |
| vertexAttribPointer | 25,978 |  | all |
| blitFramebuffer | 22,793 | 1 | all |
| texParameteri | 22,621 |  | all |
| createBuffer | 16,624 |  | all |
| bufferData | 16,624 |  | all |
| depthFunc | 12,970 |  | all |
| getProgramParameter | 11,886 |  | all |
| vertexAttribDivisor | 9,917 |  | all |
| isContextLost | 9,313 |  | all |
| getSyncParameter | 9,313 |  | all |
| createVertexArray | 6,973 |  | all |
| getActiveAttrib | 5,726 |  | all |
| getAttribLocation | 5,726 |  | all |
| createTexture | 5,242 |  | all |
| WEBGL_multi_draw.multiDrawElementsInstancedWEBGL | 4,803 | 1 | 8 |
| pixelStorei | 4,134 |  | all |
| texSubImage2D | 3,830 |  | all |
| createShader | 3,548 |  | all |
| shaderSource | 3,548 |  | all |
| compileShader | 3,548 |  | all |
| attachShader | 3,548 |  | all |
| texStorage2D | 3,319 |  | all |
| getShaderInfoLog | 3,222 |  | all |
| deleteShader | 3,222 |  | all |
| colorMask | 3,116 |  | all |
| deleteBuffer | 2,760 |  | phone-street-day |
| uniform2fv | 2,378 | 1 | all |
| deleteTexture | 2,301 |  | all |
| bindRenderbuffer | 2,218 |  | all |
| generateMipmap | 1,957 |  | all |
| texImage2D | 1,902 |  | all |
| framebufferTexture2D | 1,821 |  | all |
| createFramebuffer | 1,774 |  | all |
| createProgram | 1,774 |  | all |
| bindAttribLocation | 1,774 |  | all |
| linkProgram | 1,774 |  | all |
| drawBuffers | 1,656 |  | all |
| getProgramInfoLog | 1,611 |  | all |
| uniformMatrix3fv | 1,558 | 1 | 19 |
| fenceSync | 1,555 |  | all |
| flush | 1,555 |  | all |
| deleteSync | 1,555 |  | all |
| texParameterf | 1,443 |  | all |
| deleteVertexArray | 1,252 |  | phone-street-day |
| deleteFramebuffer | 1,212 |  | all |
| createRenderbuffer | 1,109 |  | all |
| framebufferRenderbuffer | 1,109 |  | all |
| deleteRenderbuffer | 1,015 |  | all |
| renderbufferStorage | 977 |  | all |
| texSubImage3D | 973 |  | all |
| getParameter | 410 |  | all |
| getExtension | 200 |  | all |
| renderbufferStorageMultisample | 132 |  | all |
| texStorage3D | 91 |  | all |
| getShaderPrecisionFormat | 40 |  | all |
| texImage3D | 40 |  | all |
| vertexAttrib1fv | 37 |  | 19 |
| blendEquationSeparate | 32 |  | aerial-day, aerial-dusk, harbour-night |
| clearDepth | 20 |  | all |
| clearStencil | 20 |  | all |
| cullFace | 20 |  | all |
| getContextAttributes | 20 |  | all |
| stencilMask | 20 |  | all |
| blendEquation | 18 |  | 18 |

## Draws

| | all | picture | views |
| --- | ---: | ---: | --- |
| drawElementsInstanced TRIANGLES UNSIGNED_SHORT | 515,326 | 54 | all |
| drawElements TRIANGLES UNSIGNED_SHORT, not from the start | 303,633 | 48 | all |
| multiDrawElementsWEBGL TRIANGLES UNSIGNED_SHORT | 261,784 | 30 | all |
| drawElements TRIANGLES UNSIGNED_SHORT | 257,829 | 60 | all |
| drawArrays TRIANGLES | 212,444 | 16 | all |
| drawArrays POINTS | 109,909 | 22 | all |
| drawElements TRIANGLES UNSIGNED_SHORT, empty | 89,057 | 11 | all |
| drawElements TRIANGLES UNSIGNED_INT | 73,136 | 18 | all |
| multiDrawElementsWEBGL TRIANGLES UNSIGNED_INT | 56,081 | 7 | all |
| drawElementsInstanced TRIANGLES UNSIGNED_SHORT, one instance | 53,803 | 7 | 18 |
| drawElements TRIANGLES UNSIGNED_INT, not from the start | 51,606 | 8 | all |
| drawElementsInstanced TRIANGLES UNSIGNED_SHORT, not from the start | 19,942 | 3 | 18 |
| drawElements TRIANGLES UNSIGNED_SHORT, not from the start, empty | 10,135 | 2 | all |
| drawElements TRIANGLES UNSIGNED_INT, not from the start, empty | 9,271 | 3 | 13 |
| drawElementsInstanced TRIANGLES UNSIGNED_SHORT, one instance, empty | 7,980 | 1 | 9 |
| drawElementsInstanced TRIANGLES UNSIGNED_SHORT, empty | 4,346 |  | phone-street-day |
| multiDrawElementsInstancedWEBGL TRIANGLES UNSIGNED_SHORT | 3,736 | 1 | 7 |
| drawElements TRIANGLES UNSIGNED_INT, empty | 2,164 | 1 | all |
| drawArrays POINTS, empty | 1,762 |  | 8 |
| multiDrawElementsInstancedWEBGL TRIANGLES UNSIGNED_SHORT, one instance | 1,067 | 1 | phone-street-day, tram-seat |
| drawElementsInstanced TRIANGLES UNSIGNED_SHORT, not from the start, one instance | 344 | 1 | coast-lowsun, phone-street-day |
| drawArrays TRIANGLES, empty | 1 |  | phone-street-day |

## Blend

| | all | picture | views |
| --- | ---: | ---: | --- |
| off | 1,638,355 | 156 | all |
| FUNC_ADD ONE ZERO \| alpha FUNC_ADD ONE ONE | 164,936 | 27 | 19 |
| FUNC_ADD SRC_ALPHA ONE_MINUS_SRC_ALPHA \| alpha FUNC_ADD ONE ONE_MINUS_SRC_ALPHA | 106,647 | 9 | all |
| FUNC_ADD SRC_ALPHA ONE_MINUS_SRC_ALPHA \| alpha FUNC_ADD ZERO ONE_MINUS_SRC_ALPHA | 29,449 | 4 | 17 |
| FUNC_ADD ONE ZERO \| alpha FUNC_ADD ZERO ZERO | 21,322 | 4 | 17 |
| FUNC_ADD ONE ONE_MINUS_SRC_ALPHA | 20,067 | 3 | 12 |
| FUNC_ADD DST_COLOR ONE \| alpha FUNC_ADD ZERO ONE | 18,557 | 16 | 5 |
| FUNC_ADD ONE ONE_MINUS_SRC_ALPHA \| alpha FUNC_ADD ZERO ONE_MINUS_SRC_ALPHA | 12,650 | 2 | 18 |
| FUNC_ADD SRC_ALPHA ONE \| alpha FUNC_ADD ONE ONE | 11,389 | 3 | 8 |
| FUNC_ADD DST_COLOR ONE | 7,218 | 2 | 8 |
| FUNC_ADD ONE ZERO \| alpha FUNC_ADD ZERO ONE | 6,371 |  | aerial-day, aerial-dusk, phone-street-day |
| FUNC_ADD ONE_MINUS_DST_COLOR ONE | 5,605 | 1 | 8 |
| FUNC_ADD ONE ZERO | 2,366 |  | aerial-day, aerial-dusk, phone-street-day |
| FUNC_ADD ONE ONE | 409 |  | 15 |
| MAX ONE ONE | 15 |  | harbour-night |

## Depth

| | all | picture | views |
| --- | ---: | ---: | --- |
| LEQUAL, writes | 1,617,422 | 168 | all |
| LEQUAL, does not write | 260,680 | 30 | all |
| off | 158,413 | 10 | all |
| ALWAYS, writes | 8,841 |  | aerial-day, aerial-dusk, phone-street-day |

## Raster

| | all | picture | views |
| --- | ---: | ---: | --- |
| cull none, front CCW | 1,073,095 | 116 | all |
| cull BACK, front CCW | 884,549 | 102 | all |
| cull BACK, front CW | 70,499 | 6 | 19 |
| cull none, front CW | 17,213 | 2 | 9 |

## Polygon offset (factor, units)

| | all | picture | views |
| --- | ---: | ---: | --- |
| none | 1,852,287 | 190 | all |
| 1.6, 1 | 57,967 |  | 15 |
| -1, -1 | 50,838 | 3 | 18 |
| 0, -2 | 50,502 | 8 | all |
| -1, -4 | 18,557 | 16 | 5 |
| -2, -4 | 11,219 | 2 | 8 |
| -4, -3000 | 2,379 | 1 | 6 |
| -4, -8 | 1,604 | 1 | forecourt-night, harbour-night |
| 1.1, 3 | 3 |  | ferry-deck |

## Color mask

| | all | picture | views |
| --- | ---: | ---: | --- |
| rgba | 1,986,870 | 202 | all |
| nothing | 58,486 |  | 15 |

## Other state at a draw

| | all | picture | views |
| --- | ---: | ---: | --- |
| none | 1,744,625 | 174 | all |
| SAMPLE_ALPHA_TO_COVERAGE | 240,663 | 28 | all |
| SCISSOR_TEST | 60,068 | 29 | all |

## Targets of draws

| | all | picture | views |
| --- | ---: | ---: | --- |
| color0:RGBA8 depth:DEPTH_COMPONENT24 x4 | 1,783,914 | 188 | all |
| color0:RGBA8 | 110,918 | 7 | all |
| color0:R8 depth:DEPTH_COMPONENT16 | 57,967 |  | 15 |
| color0:R16F depth:DEPTH_COMPONENT24 | 42,671 | 28 | 15 |
| canvas | 19,366 | 1 | all |
| color0:RGBA8 color1:RGBA8 color2:RGBA8 color3:RG16F | 12,421 | 1 | 19 |
| color0:RGB10_A2 | 12,317 | 1 | 19 |
| color0:RGBA8 depth:DEPTH_COMPONENT24 | 2,366 |  | aerial-day, aerial-dusk, phone-street-day |
| color0:RGBA16F | 2,239 | 1 | all |
| color0:R16F | 1,174 |  | 15 |
| color0:R8 depth:DEPTH_COMPONENT24 | 3 |  | ferry-deck |

## Passes

| | all | picture | views |
| --- | ---: | ---: | --- |
| color0:RGBA8, clear COLOR+DEPTH+STENCIL | 93,840 | 5 | all |
| color0:RGBA8 depth:DEPTH_COMPONENT24 x4, clear COLOR+DEPTH+STENCIL | 22,308 | 1 | all |
| canvas, clear COLOR+DEPTH+STENCIL | 19,344 | 1 | all |
| color0:RGBA8, not cleared | 17,078 | 2 | all |
| color0:RGBA8 color1:RGBA8 color2:RGBA8 color3:RG16F, clear COLOR+DEPTH+STENCIL | 12,421 | 1 | 19 |
| color0:RGB10_A2, clear COLOR+DEPTH+STENCIL | 12,317 | 1 | 19 |
| color0:RGBA8 depth:DEPTH_COMPONENT24, clear COLOR+DEPTH+STENCIL | 2,366 |  | aerial-day, aerial-dusk, phone-street-day |
| color0:R16F depth:DEPTH_COMPONENT24, clear COLOR+DEPTH+STENCIL | 1,872 | 1 | 15 |
| color0:RGBA16F, not cleared | 1,588 | 1 | all |
| color0:R8 depth:DEPTH_COMPONENT16, clear COLOR+DEPTH+STENCIL | 1,385 |  | 15 |
| color0:R16F, clear COLOR+DEPTH+STENCIL | 1,174 |  | 15 |
| color0:RGBA8 depth:DEPTH_COMPONENT24 x4, not cleared | 221 |  | 17 |
| color0:RGBA16F, clear COLOR+DEPTH+STENCIL | 116 |  | 15 |
| color0:R8 depth:DEPTH_COMPONENT24, clear COLOR+DEPTH+STENCIL | 3 |  | ferry-deck |

## Vertex attributes

| | all | picture | views |
| --- | ---: | ---: | --- |
| vec3 <- 3 x FLOAT | 2,914,705 | 293 | all |
| mat4 <- 4 x FLOAT, per instance | 1,728,320 | 168 | all |
| vec2 <- 2 x FLOAT | 887,229 | 91 | all |
| float <- 1 x FLOAT | 503,296 | 71 | all |
| vec3 <- 3 x FLOAT, per instance | 495,772 | 55 | all |
| vec4 <- 4 x FLOAT, per instance | 457,083 | 38 | all |
| vec4 <- 4 x FLOAT | 412,864 | 37 | all |
| vec3 <- 4 x BYTE normalised | 347,255 | 46 | all |
| float <- 1 x UNSIGNED_BYTE, ODD stride 1 | 268,216 | 24 | all |
| vec2 <- 2 x FLOAT, per instance | 171,769 | 14 | all |
| vec4 <- 4 x UNSIGNED_BYTE, per instance | 117,477 | 11 | 19 |
| vec3 <- 3 x BYTE normalised, ODD stride 3 | 109,412 | 23 | all |
| vec4 <- 4 x BYTE normalised | 107,745 | 17 | 19 |
| float <- 1 x FLOAT, per instance | 94,506 | 10 | all |
| vec4 <- 4 x UNSIGNED_BYTE | 83,763 | 14 | all |
| vec4 <- 4 x UNSIGNED_BYTE normalised | 83,121 | 17 | 19 |
| vec2 <- 2 x BYTE normalised, ODD stride 2 | 78,723 | 10 | all |
| vec2 <- 2 x HALF_FLOAT | 37,927 | 7 | all |
| float <- constant 0 | 34,471 | 2 | 19 |
| vec2 <- 2 x UNSIGNED_BYTE normalised, ODD stride 2 | 21,143 | 1 | all |
| vec2 <- 2 x UNSIGNED_BYTE, ODD stride 2 | 16,898 | 3 | all |
| vec2 <- 2 x UNSIGNED_SHORT normalised | 9,594 | 1 | 18 |
| float <- 1 x UNSIGNED_BYTE, per instance, ODD stride 1 | 3,175 | 1 | 5 |
| vec4 <- 4 x BYTE | 1,868 | 2 | forecourt-night, stop-day, tram-seat |

## Textures at a draw

| | all | picture | views |
| --- | ---: | ---: | --- |
| SAMPLER_2D <- RGBA8, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 2,272,708 | 264 | all |
| SAMPLER_2D <- RGBA8, LINEAR_MIPMAP_LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 1,646,889 | 183 | all |
| SAMPLER_2D <- RGBA, NEAREST/NEAREST, REPEAT/REPEAT | 1,352,250 | 365 | all |
| SAMPLER_2D <- RGBA16F, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 1,192,368 | 169 | all |
| SAMPLER_2D_SHADOW <- DEPTH_COMPONENT16, LINEAR/LINEAR, REPEAT/REPEAT, compare LEQUAL | 1,145,654 | 161 | 15 |
| SAMPLER_2D <- RGBA8, LINEAR_MIPMAP_LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE, anisotropy | 779,350 | 82 | all |
| SAMPLER_2D <- RGBA32F, NEAREST/NEAREST, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 779,321 | 114 | all |
| SAMPLER_2D <- R8, LINEAR_MIPMAP_LINEAR/LINEAR, REPEAT/REPEAT | 711,928 | 98 | all |
| SAMPLER_2D <- RGBA8, LINEAR_MIPMAP_LINEAR/LINEAR, REPEAT/CLAMP_TO_EDGE, anisotropy | 442,470 | 32 | all |
| SAMPLER_2D_SHADOW <- DEPTH_COMPONENT24, NEAREST/NEAREST, CLAMP_TO_EDGE/CLAMP_TO_EDGE, compare ALWAYS | 408,437 | 161 | 5 |
| SAMPLER_2D <- R8, LINEAR_MIPMAP_LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE, anisotropy | 401,339 | 63 | all |
| SAMPLER_2D <- RG8, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 390,801 | 63 | all |
| SAMPLER_2D_ARRAY <- RGBA8, LINEAR_MIPMAP_LINEAR/LINEAR, REPEAT/REPEAT, anisotropy | 382,669 | 46 | 18 |
| SAMPLER_2D <- RGBA8, LINEAR_MIPMAP_LINEAR/LINEAR, REPEAT/REPEAT, anisotropy | 132,133 | 26 | all |
| SAMPLER_2D <- DEPTH_COMPONENT24, NEAREST/NEAREST, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 78,120 | 5 | all |
| SAMPLER_2D_ARRAY <- RGBA8, LINEAR_MIPMAP_LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE, anisotropy | 68,637 | 5 | 18 |
| SAMPLER_CUBE <- RGBA, NEAREST/NEAREST, REPEAT/REPEAT | 58,360 | 6 | 18 |
| SAMPLER_2D <- RGB5_A1, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 56,339 | 9 | all |
| SAMPLER_2D <- RGBA8, NEAREST/NEAREST, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 42,574 | 20 | all |
| SAMPLER_2D <- RGB10_A2, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 37,121 | 3 | 19 |
| SAMPLER_2D_ARRAY <- RGBA8, NEAREST/NEAREST, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 32,505 | 43 | 9 |
| SAMPLER_2D <- SRGB8_ALPHA8, LINEAR_MIPMAP_LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 22,071 | 3 | 9 |
| SAMPLER_2D <- RG8, LINEAR_MIPMAP_LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 21,990 | 4 | 19 |
| SAMPLER_3D <- RGBA8, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE/CLAMP_TO_EDGE | 21,660 | 3 | 9 |
| SAMPLER_2D <- RGBA8, LINEAR_MIPMAP_LINEAR/LINEAR, REPEAT/REPEAT | 17,400 | 8 | phone-street-day |
| SAMPLER_3D <- RG8, LINEAR_MIPMAP_LINEAR/LINEAR, REPEAT/REPEAT/REPEAT | 15,683 | 1 | all |
| SAMPLER_2D <- RG16F, NEAREST/NEAREST, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 12,317 | 1 | 19 |
| SAMPLER_2D_ARRAY <- R8, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 6,796 | 2 | 9 |
| SAMPLER_2D <- R8, NEAREST/NEAREST, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 5,525 | 8 | 15 |
| SAMPLER_2D <- R16F, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 5,358 | 3 | 15 |
| SAMPLER_2D <- SRGB8_ALPHA8, LINEAR_MIPMAP_LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE, anisotropy | 3,009 | 4 | tram-seat |
| SAMPLER_CUBE <- RGBA8, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 2,943 | 4 | ferry-deck, tram-seat |
| SAMPLER_2D_SHADOW <- DEPTH_COMPONENT24, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE, compare LEQUAL | 711 | 1 | ferry-deck |
| SAMPLER_3D <- RGBA, NEAREST/NEAREST, REPEAT/REPEAT/REPEAT | 411 |  | 8 |
| SAMPLER_2D <- R16F, NEAREST/NEAREST, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 117 |  | 15 |

## Blits

| | all | picture | views |
| --- | ---: | ---: | --- |
| COLOR+DEPTH NEAREST, color0:RGBA8 depth:DEPTH_COMPONENT24 x4 -> color0:RGBA8 depth:DEPTH_COMPONENT24, same size | 22,529 | 1 | all |
| COLOR NEAREST, color0:RGBA8 depth:DEPTH_COMPONENT24 -> color0:RGBA8 of TEXTURE_CUBE_MAP depth:DEPTH_COMPONENT24, same size | 264 |  | ferry-deck, tram-seat |

## Buffer uploads

| | all | picture | views |
| --- | ---: | ---: | --- |
| bufferSubData ARRAY_BUFFER from Float32Array | 572,893 | 44 | all |
| bufferSubData ARRAY_BUFFER from Uint8Array | 91,593 | 7 | all |
| bufferData ARRAY_BUFFER STATIC_DRAW from Float32Array | 10,664 |  | all |
| bufferData ELEMENT_ARRAY_BUFFER STATIC_DRAW from Uint16Array | 1,952 |  | all |
| bufferData ARRAY_BUFFER DYNAMIC_DRAW from Float32Array | 879 |  | all |
| bufferSubData ELEMENT_ARRAY_BUFFER from Uint32Array | 819 |  | all |
| bufferData ARRAY_BUFFER STATIC_DRAW from Int8Array | 782 |  | all |
| bufferSubData ARRAY_BUFFER from Int8Array | 755 |  | 18 |
| bufferSubData ARRAY_BUFFER from Uint16Array | 755 |  | 18 |
| bufferData ELEMENT_ARRAY_BUFFER STATIC_DRAW from Uint16Array, ODD length | 661 |  | all |
| bufferData ARRAY_BUFFER STATIC_DRAW from Uint8Array | 572 |  | all |
| bufferData ARRAY_BUFFER STATIC_DRAW from Int8Array, ODD length | 465 |  | all |
| bufferData ELEMENT_ARRAY_BUFFER STATIC_DRAW from Uint32Array | 267 |  | all |
| bufferData ARRAY_BUFFER STATIC_DRAW from Uint8Array, ODD length | 226 |  | all |
| bufferSubData ELEMENT_ARRAY_BUFFER from Uint16Array, ODD place or length | 122 |  | all |
| bufferSubData ELEMENT_ARRAY_BUFFER from Uint16Array | 97 |  | all |
| bufferData ARRAY_BUFFER STATIC_DRAW from Uint16Array | 84 |  | all |
| bufferData ARRAY_BUFFER DYNAMIC_DRAW from Int8Array | 18 |  | 18 |
| bufferData ARRAY_BUFFER DYNAMIC_DRAW from Uint8Array | 18 |  | 18 |
| bufferData ARRAY_BUFFER DYNAMIC_DRAW from Uint16Array | 18 |  | 18 |
| bufferData ELEMENT_ARRAY_BUFFER DYNAMIC_DRAW from Uint32Array | 18 |  | 18 |

## Bytes of uniforms of one program

| | all | picture | views |
| --- | ---: | ---: | --- |
| up to 1024 | 543 |  | all |
| up to 256 | 571 |  | all |
| up to 4096 | 253 |  | all |

## Clear colors

| | all | picture | views |
| --- | ---: | ---: | --- |
| 0, 0, 0, 1 | 22,209 | 1 | all |
| 0.367, 0.554, 0.729, 1 | 12,425 | 1 | 10 |
| 0.031, 0.07, 0.162, 1 | 4,305 | 1 | 5 |
| 0, 0, 0, 0 | 2,843 |  | 8 |
| 0.13, 0.139, 0.308, 1 | 1,492 | 1 | aerial-dusk, rooftop-snow, street-dusk |
| 0.389, 0.541, 0.698, 1 | 1,124 | 1 | coast-lowsun, street-lowsun |

## Clears

| | all | picture | views |
| --- | ---: | ---: | --- |
| clear COLOR+DEPTH+STENCIL | 165,274 | 9 | all |
| clear COLOR+DEPTH+STENCIL, scissor | 1,872 | 1 | 15 |

## Extensions

| | all | picture | views |
| --- | ---: | ---: | --- |
| EXT_color_buffer_float: there | 20 |  | all |
| WEBGL_clip_cull_distance: there | 20 |  | all |
| OES_texture_float_linear: there | 20 |  | all |
| EXT_color_buffer_half_float: there | 20 |  | all |
| WEBGL_multisampled_render_to_texture: not there | 20 |  | all |
| WEBGL_render_shared_exponent: there | 20 |  | all |
| WEBGL_debug_renderer_info: there | 20 |  | all |
| WEBGL_multi_draw: there | 20 |  | all |
| KHR_parallel_shader_compile: there | 20 |  | all |
| EXT_texture_filter_anisotropic: there | 20 |  | all |

## Mip levels made

| | all | picture | views |
| --- | ---: | ---: | --- |
| TEXTURE_2D RGBA8, size no power of two | 1,230 |  | all |
| TEXTURE_2D R8, size no power of two | 303 |  | all |
| TEXTURE_2D RGBA8 | 267 |  | all |
| TEXTURE_2D R8 | 69 |  | all |
| TEXTURE_2D_ARRAY RGBA8 | 36 |  | 18 |
| TEXTURE_3D RG8 | 20 |  | all |
| TEXTURE_2D RG8, size no power of two | 20 |  | all |
| TEXTURE_2D SRGB8_ALPHA8, size no power of two | 12 |  | 9 |

## Other values

| | all | picture | views |
| --- | ---: | ---: | --- |
| drawBuffers COLOR_ATTACHMENT0 | 1,598 |  | all |
| drawBuffers COLOR_ATTACHMENT0 COLOR_ATTACHMENT1 COLOR_ATTACHMENT2 COLOR_ATTACHMENT3 | 38 |  | 19 |
| getContext webgl2 {"alpha":true,"depth":false,"stencil":false,"antialias":false,"premultipliedAlpha":true,"preserveDrawingBuffer":false,"powerPreference":"default","failIfMajorPerformanceCaveat":false} | 20 |  | all |
| clearDepth 1 | 20 |  | all |
| clearStencil 0 | 20 |  | all |
| drawBuffers BACK | 20 |  | all |

## Pieces of one multi draw

| | all | picture | views |
| --- | ---: | ---: | --- |
| 1 | 64,730 | 10 | all |
| 17 to 64 | 41,846 | 5 | all |
| 2 to 4 | 114,862 | 16 | all |
| 5 to 16 | 81,969 | 11 | all |
| more | 19,261 | 3 | 18 |

## PixelStorei

| | all | picture | views |
| --- | ---: | ---: | --- |
| UNPACK_ALIGNMENT = 4 | 761 |  | all |
| UNPACK_ALIGNMENT = 1 | 758 |  | all |
| UNPACK_ROW_LENGTH = 0 | 406 |  | 14 |
| UNPACK_IMAGE_HEIGHT = 0 | 406 |  | 14 |
| UNPACK_FLIP_Y_WEBGL = 0 | 269 |  | all |
| UNPACK_FLIP_Y_WEBGL = 1 | 250 |  | all |
| UNPACK_ROW_LENGTH = 1024 | 220 |  | 10 |
| UNPACK_IMAGE_HEIGHT = 784 | 220 |  | 10 |
| UNPACK_ROW_LENGTH = 1536 | 186 |  | 8 |
| UNPACK_IMAGE_HEIGHT = 1536 | 186 |  | 8 |
| UNPACK_SKIP_ROWS = 0 | 169 |  | 14 |
| UNPACK_PREMULTIPLY_ALPHA_WEBGL = 0 | 60 |  | all |
| UNPACK_PREMULTIPLY_ALPHA_WEBGL = 1 | 40 |  | all |
| UNPACK_SKIP_ROWS = 256 | 31 |  | 8 |
| UNPACK_SKIP_ROWS = 512 | 31 |  | 8 |
| UNPACK_SKIP_ROWS = 768 | 31 |  | 8 |
| UNPACK_SKIP_ROWS = 1024 | 31 |  | 8 |
| UNPACK_SKIP_ROWS = 1280 | 31 |  | 8 |
| UNPACK_COLORSPACE_CONVERSION_WEBGL = 0 | 20 |  | all |
| UNPACK_SKIP_PIXELS = 0 | 14 |  | 14 |
| UNPACK_SKIP_IMAGES = 0 | 14 |  | 14 |

## Render buffers

| | all | picture | views |
| --- | ---: | ---: | --- |
| DEPTH_COMPONENT24 | 977 |  | all |
| RGBA8 x4 | 66 |  | all |
| DEPTH_COMPONENT24 x4 | 66 |  | all |

## Texture parameters

| | all | picture | views |
| --- | ---: | ---: | --- |
| TEXTURE_WRAP_T = CLAMP_TO_EDGE | 5,434 |  | all |
| TEXTURE_WRAP_S = CLAMP_TO_EDGE | 5,256 |  | all |
| TEXTURE_MAG_FILTER = LINEAR | 4,192 |  | all |
| TEXTURE_MIN_FILTER = LINEAR | 2,512 |  | all |
| TEXTURE_MIN_FILTER = LINEAR_MIPMAP_LINEAR | 1,680 |  | all |
| TEXTURE_MIN_FILTER = NEAREST | 1,470 |  | all |
| TEXTURE_MAG_FILTER = NEAREST | 1,470 |  | all |
| TEXTURE_MAX_ANISOTROPY_EXT = 4 | 1,083 |  | all |
| TEXTURE_WRAP_S = REPEAT | 326 |  | all |
| TEXTURE_MAX_ANISOTROPY_EXT = 8 | 320 |  | all |
| TEXTURE_WRAP_T = REPEAT | 148 |  | all |
| TEXTURE_WRAP_R = CLAMP_TO_EDGE | 71 |  | all |
| TEXTURE_MAX_ANISOTROPY_EXT = 2 | 40 |  | all |
| TEXTURE_COMPARE_MODE = COMPARE_REF_TO_TEXTURE | 21 |  | all |
| TEXTURE_WRAP_R = REPEAT | 20 |  | all |
| TEXTURE_COMPARE_FUNC = LEQUAL | 16 |  | 15 |
| TEXTURE_COMPARE_FUNC = ALWAYS | 5 |  | 5 |

## Texture uploads

| | all | picture | views |
| --- | ---: | ---: | --- |
| texSubImage2D TEXTURE_2D RGBA32F from RGBA FLOAT in Float32Array; no color conversion, alignment 1 | 988 |  | all |
| texImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in nothing; no color conversion, alignment 1 | 971 |  | all |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in ImageBitmap; no color conversion | 737 |  | all |
| texSubImage3D TEXTURE_2D_ARRAY RGBA8 from RGBA UNSIGNED_BYTE in Uint8Array, a part; no color conversion, alignment 1 | 690 |  | 18 |
| texSubImage2D TEXTURE_2D R8 from RED UNSIGNED_BYTE in Uint8Array; no color conversion, alignment 1 | 624 |  | all |
| texSubImage2D TEXTURE_2D RG8 from RG UNSIGNED_BYTE in Uint8Array; no color conversion, alignment 1 | 457 |  | all |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in HTMLCanvasElement; flip y, no color conversion | 289 |  | all |
| texImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in nothing; no color conversion | 255 |  | all |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in Uint8Array; no color conversion, alignment 1 | 253 |  | all |
| texImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in nothing; flip y, no color conversion | 244 |  | all |
| texSubImage3D TEXTURE_2D_ARRAY R8 from RED UNSIGNED_BYTE in ImageBitmap, a part; no color conversion, alignment 1, row length, image height | 220 |  | 10 |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in ImageBitmap, a part; flip y, no color conversion, row length, image height, skip | 155 |  | 8 |
| texImage2D TEXTURE_CUBE_MAP RGBA from RGBA UNSIGNED_BYTE in Uint8Array | 120 |  | all |
| texSubImage2D TEXTURE_2D R16F from RED HALF_FLOAT in Uint16Array; no color conversion, alignment 1 | 117 |  | 15 |
| texSubImage2D TEXTURE_2D RGB5_A1 from RGBA UNSIGNED_SHORT_5_5_5_1 in Uint16Array; no color conversion, alignment 1 | 81 |  | all |
| texImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in nothing | 60 |  | all |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in ImageBitmap; flip y, no color conversion | 43 |  | 17 |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in ImageBitmap, a part; flip y, no color conversion, row length, image height | 31 |  | 8 |
| texImage2D TEXTURE_2D R16F from RED HALF_FLOAT in nothing; no color conversion | 29 |  | 15 |
| texImage2D TEXTURE_2D RGB10_A2 from RGBA UNSIGNED_INT_2_10_10_10_REV in nothing; flip y, no color conversion | 29 |  | 17 |
| texImage2D TEXTURE_2D R16F from RED HALF_FLOAT in nothing; no color conversion, alignment 1 | 29 |  | 14 |
| texSubImage3D TEXTURE_2D_ARRAY RGBA8 from RGBA UNSIGNED_BYTE in Uint8Array; no color conversion, alignment 1 | 27 |  | all |
| texImage2D TEXTURE_2D RG16F from RG HALF_FLOAT in nothing; flip y, no color conversion | 23 |  | 17 |
| texImage2D TEXTURE_2D RGB10_A2 from RGBA UNSIGNED_INT_2_10_10_10_REV in nothing; no color conversion, alignment 1 | 23 |  | 12 |
| texImage2D TEXTURE_2D RGBA from RGBA UNSIGNED_BYTE in Uint8Array | 20 |  | all |
| texImage3D TEXTURE_2D_ARRAY RGBA from RGBA UNSIGNED_BYTE in Uint8Array | 20 |  | all |
| texImage3D TEXTURE_3D RGBA from RGBA UNSIGNED_BYTE in Uint8Array | 20 |  | all |
| texImage2D TEXTURE_2D RGBA16F from RGBA HALF_FLOAT in nothing | 20 |  | all |
| texSubImage3D TEXTURE_3D RG8 from RG UNSIGNED_BYTE in Uint8Array; no color conversion, alignment 1 | 20 |  | all |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in HTMLCanvasElement; flip y, premultiply, no color conversion | 20 |  | all |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in HTMLImageElement; flip y, premultiply, no color conversion | 20 |  | all |
| texImage2D TEXTURE_2D R8 from RED UNSIGNED_BYTE in nothing; no color conversion | 16 |  | 15 |
| texSubImage3D TEXTURE_3D RGBA8 from RGBA UNSIGNED_BYTE in Uint8Array; no color conversion, alignment 1 | 16 |  | 9 |
| texImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in nothing; flip y, premultiply, no color conversion | 14 |  | 9 |
| texImage2D TEXTURE_2D RG16F from RG HALF_FLOAT in nothing; no color conversion, alignment 1 | 12 |  | 11 |
| texSubImage2D TEXTURE_2D SRGB8_ALPHA8 from RGBA UNSIGNED_BYTE in HTMLCanvasElement; flip y, no color conversion | 12 |  | 9 |
| texImage2D TEXTURE_CUBE_MAP RGBA8 from RGBA UNSIGNED_BYTE in nothing; no color conversion | 12 |  | ferry-deck, tram-seat |
| texImage2D TEXTURE_2D RGBA16F from RGBA HALF_FLOAT in nothing; no color conversion, alignment 1 | 9 |  | 9 |
| texImage2D TEXTURE_2D RGBA16F from RGBA HALF_FLOAT in nothing; flip y, no color conversion | 5 |  | 5 |
| texImage2D TEXTURE_2D RGB10_A2 from RGBA UNSIGNED_INT_2_10_10_10_REV in nothing; no color conversion | 5 |  | 4 |
| texImage2D TEXTURE_2D RG16F from RG HALF_FLOAT in nothing; no color conversion | 3 |  | ferry-deck, harbour-night, tram-seat |
| texImage2D TEXTURE_2D R16F from RED HALF_FLOAT in nothing; flip y, no color conversion | 2 |  | aerial-day, street-snow |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in ImageBitmap; flip y, premultiply, no color conversion | 2 |  | coast-lowsun, street-lowsun |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in HTMLImageElement; flip y, no color conversion | 1 |  | ferry-deck |
| texImage2D TEXTURE_2D RGBA16F from RGBA HALF_FLOAT in nothing; no color conversion | 1 |  | hall |

## Textures made

| | all | picture | views |
| --- | ---: | ---: | --- |
| texStorage2D TEXTURE_2D RGBA8, with levels, size no power of two | 876 |  | all |
| texStorage2D TEXTURE_2D RGBA32F, size no power of two | 856 |  | all |
| texStorage2D TEXTURE_2D RG8, size no power of two | 437 |  | all |
| texStorage2D TEXTURE_2D R8, with levels, size no power of two | 303 |  | all |
| texStorage2D TEXTURE_2D R8 | 252 |  | all |
| texStorage2D TEXTURE_2D RGBA8, with levels | 229 |  | all |
| texStorage2D TEXTURE_2D RGB5_A1, size no power of two | 81 |  | all |
| texStorage2D TEXTURE_2D R8, with levels | 69 |  | all |
| texStorage2D TEXTURE_2D RGBA32F | 47 |  | all |
| texStorage2D TEXTURE_2D RGBA8 | 40 |  | all |
| texStorage3D TEXTURE_2D_ARRAY RGBA8, with levels | 36 |  | 18 |
| texStorage2D TEXTURE_2D DEPTH_COMPONENT24 | 26 |  | all |
| texStorage2D TEXTURE_2D DEPTH_COMPONENT24, size no power of two | 23 |  | all |
| texStorage2D TEXTURE_2D RGBA8, size no power of two | 20 |  | all |
| texStorage3D TEXTURE_3D RG8, with levels | 20 |  | all |
| texStorage2D TEXTURE_2D RG8, with levels, size no power of two | 20 |  | all |
| texStorage3D TEXTURE_3D RGBA8, size no power of two | 16 |  | 9 |
| texStorage2D TEXTURE_2D DEPTH_COMPONENT16 | 15 |  | 15 |
| texStorage2D TEXTURE_2D R16F, size no power of two | 15 |  | 15 |
| texStorage2D TEXTURE_2D SRGB8_ALPHA8, with levels, size no power of two | 10 |  | 9 |
| texStorage3D TEXTURE_2D_ARRAY R8, size no power of two | 10 |  | 10 |
| texStorage3D TEXTURE_2D_ARRAY RGBA8 | 9 |  | 9 |

## Textures of one program

| | all | picture | views |
| --- | ---: | ---: | --- |
|  0 | 250 |  | all |
|  1 | 189 |  | all |
|  2 | 112 |  | all |
|  3 | 93 |  | all |
|  4 | 109 |  | all |
|  5 | 144 |  | all |
|  6 | 143 |  | all |
|  7 | 45 |  | all |
|  8 | 75 |  | all |
|  9 | 39 |  | all |
| 10 | 74 |  | all |
| 11 | 37 |  | 19 |
| 12 | 1 |  | phone-street-day |
| 13 | 1 |  | ferry-deck |
| 14 | 20 |  | all |
| 15 | 19 |  | 19 |
| 16 | 16 |  | 9 |

## Uniform calls

| | all | picture | views |
| --- | ---: | ---: | --- |
| uniform4fv of Float32Array | 3,613,343 | 434 | all |
| uniform1f | 1,104,012 | 146 | all |
| uniformMatrix4fv of Float32Array | 1,096,861 | 187 | all |
| uniform4f | 499,445 | 47 | all |
| uniform1fv of Float32Array | 289,679 | 49 | all |
| uniform2f | 206,846 | 36 | all |
| uniform3f | 201,421 | 61 | all |
| uniform3fv of Float32Array | 153,983 | 20 | all |
| uniform1fv of Array | 89,010 | 16 | all |
| uniform1i | 46,275 | 6 | all |
| uniform2fv of Float32Array | 2,359 | 1 | all |
| uniformMatrix3fv of Float32Array | 1,558 | 1 | 19 |
| uniform3fv of Array | 49 |  | all |
| uniform2fv of Array | 19 |  | 19 |
| uniform4fv of Array | 19 |  | 19 |

## Uniforms of the programs

| | all | picture | views |
| --- | ---: | ---: | --- |
| vec3 | 6,561 |  | all |
| float | 5,195 |  | all |
| SAMPLER_2D | 4,992 |  | all |
| vec2 | 4,247 |  | all |
| mat4 | 3,530 |  | all |
| vec4 | 3,111 |  | all |
| vec4[9] | 2,274 |  | all |
| bool | 1,204 |  | all |
| int | 973 |  | all |
| SAMPLER_2D_SHADOW | 721 |  | all |
| vec4[3] | 604 |  | all |
| SAMPLER_2D_ARRAY | 160 |  | all |
| float[3] | 142 |  | all |
| vec4[2] | 95 |  | all |
| float[4] | 94 |  | all |
| vec3[3] | 89 |  | all |
| float[2] | 76 |  | all |
| SAMPLER_3D | 56 |  | all |
| vec4[16] | 52 |  | 18 |
| vec4[4] | 39 |  | all |
| vec4[64] | 39 |  | all |
| SAMPLER_CUBE | 36 |  | all |
| vec4[5] | 34 |  | 17 |
| vec3[5] | 34 |  | 17 |
| mat3 | 23 |  | 19 |
| float[16] | 18 |  | 18 |
| vec3[15] | 15 |  | 9 |
| float[22] | 15 |  | 9 |
| vec3[36] | 9 |  | 9 |
| vec3[18] | 7 |  | 7 |

## Values of activeTexture

| | all | picture | views |
| --- | ---: | ---: | --- |
| TEXTURE1 | 396,264 | 45 | all |
| TEXTURE5 | 366,356 | 42 | all |
| TEXTURE4 | 320,564 | 27 | all |
| TEXTURE2 | 305,401 | 27 | all |
| TEXTURE6 | 232,856 | 23 | all |
| TEXTURE8 | 231,054 | 39 | all |
| TEXTURE3 | 220,014 | 24 | all |
| TEXTURE7 | 203,111 | 24 | all |
| TEXTURE0 | 169,963 | 12 | all |
| TEXTURE9 | 119,592 | 17 | all |
| TEXTURE10 | 38,887 | 3 | all |
| TEXTURE11 | 21,810 | 3 | all |
| TEXTURE13 | 20,518 | 3 | all |
| TEXTURE12 | 13,202 | 2 | all |
| TEXTURE14 | 11,603 | 2 | 19 |
| TEXTURE31 | 20 |  | all |
| TEXTURE15 | 9 |  | 9 |

## Values of blendEquation

| | all | picture | views |
| --- | ---: | ---: | --- |
| FUNC_ADD | 18 |  | 18 |

## Values of createShader

| | all | picture | views |
| --- | ---: | ---: | --- |
| VERTEX_SHADER | 1,774 |  | all |
| FRAGMENT_SHADER | 1,774 |  | all |

## Values of cullFace

| | all | picture | views |
| --- | ---: | ---: | --- |
| BACK | 20 |  | all |

## Values of depthFunc

| | all | picture | views |
| --- | ---: | ---: | --- |
| LEQUAL | 6,495 |  | all |
| ALWAYS | 6,475 |  | aerial-day, aerial-dusk, phone-street-day |

## Values of disable

| | all | picture | views |
| --- | ---: | ---: | --- |
| DEPTH_TEST | 158,078 | 10 | all |
| CULL_FACE | 152,524 | 15 | all |
| BLEND | 93,184 | 12 | all |
| SAMPLE_ALPHA_TO_COVERAGE | 89,458 | 11 | all |
| POLYGON_OFFSET_FILL | 45,835 | 6 | all |
| SCISSOR_TEST | 19,183 | 2 | all |
| STENCIL_TEST | 20 |  | all |

## Values of enable

| | all | picture | views |
| --- | ---: | ---: | --- |
| DEPTH_TEST | 158,098 | 10 | all |
| CULL_FACE | 152,544 | 15 | all |
| BLEND | 93,184 | 12 | all |
| SAMPLE_ALPHA_TO_COVERAGE | 89,438 | 11 | all |
| POLYGON_OFFSET_FILL | 45,815 | 6 | all |
| SCISSOR_TEST | 19,163 | 2 | all |

## Values of fenceSync

| | all | picture | views |
| --- | ---: | ---: | --- |
| SYNC_GPU_COMMANDS_COMPLETE | 1,555 |  | all |

## Values of frontFace

| | all | picture | views |
| --- | ---: | ---: | --- |
| CCW | 41,293 | 3 | all |
| CW | 41,273 | 3 | 19 |

## Values of getExtension

| | all | picture | views |
| --- | ---: | ---: | --- |
| EXT_color_buffer_float | 20 |  | all |
| WEBGL_clip_cull_distance | 20 |  | all |
| OES_texture_float_linear | 20 |  | all |
| EXT_color_buffer_half_float | 20 |  | all |
| WEBGL_multisampled_render_to_texture | 20 |  | all |
| WEBGL_render_shared_exponent | 20 |  | all |
| WEBGL_debug_renderer_info | 20 |  | all |
| WEBGL_multi_draw | 20 |  | all |
| KHR_parallel_shader_compile | 20 |  | all |
| EXT_texture_filter_anisotropic | 20 |  | all |

## Values of getParameter

| | all | picture | views |
| --- | ---: | ---: | --- |
| MAX_VERTEX_ATTRIBS | 40 |  | all |
| MAX_TEXTURE_IMAGE_UNITS | 20 |  | all |
| MAX_VERTEX_TEXTURE_IMAGE_UNITS | 20 |  | all |
| MAX_TEXTURE_SIZE | 20 |  | all |
| MAX_CUBE_MAP_TEXTURE_SIZE | 20 |  | all |
| MAX_VERTEX_UNIFORM_VECTORS | 20 |  | all |
| MAX_VARYING_VECTORS | 20 |  | all |
| MAX_FRAGMENT_UNIFORM_VECTORS | 20 |  | all |
| MAX_SAMPLES | 20 |  | all |
| SAMPLES | 20 |  | all |
| MAX_COMBINED_TEXTURE_IMAGE_UNITS | 20 |  | all |
| VERSION | 20 |  | all |
| SCISSOR_BOX | 20 |  | all |
| VIEWPORT | 20 |  | all |
| UNMASKED_RENDERER_WEBGL | 20 |  | all |
| MAX_TEXTURE_MAX_ANISOTROPY_EXT | 20 |  | all |
| UNPACK_ROW_LENGTH | 14 |  | 14 |
| UNPACK_IMAGE_HEIGHT | 14 |  | 14 |
| UNPACK_SKIP_PIXELS | 14 |  | 14 |
| UNPACK_SKIP_ROWS | 14 |  | 14 |
| UNPACK_SKIP_IMAGES | 14 |  | 14 |

## Values of getProgramParameter

| | all | picture | views |
| --- | ---: | ---: | --- |
| COMPLETION_STATUS_KHR | 7,053 |  | all |
| LINK_STATUS | 1,611 |  | all |
| ACTIVE_UNIFORMS | 1,611 |  | all |
| ACTIVE_ATTRIBUTES | 1,611 |  | all |

## Vertex attributes of one draw

| | all | picture | views |
| --- | ---: | ---: | --- |
|  1 | 273,344 | 31 | all |
|  2 | 171,402 | 24 | all |
|  3 | 583,907 | 93 | all |
|  4 | 454,675 | 56 | all |
|  5 | 78,228 | 11 | all |
|  6 | 132,887 | 17 | all |
|  7 | 32,111 | 10 | 17 |
|  8 | 44,974 | 4 | 18 |
|  9 | 68,637 | 5 | 18 |
| 10 | 52,051 | 5 | 19 |
| 11 | 73,147 | 6 | all |
| 12 | 13,959 | 2 | 7 |
| 13 | 8,112 | 2 | 9 |
| 14 | 57,922 | 6 | all |

## Vertex buffers of one draw

| | all | picture | views |
| --- | ---: | ---: | --- |
|  1 | 353,498 | 38 | all |
|  2 | 197,663 | 23 | all |
|  3 | 950,157 | 134 | all |
|  4 | 243,598 | 31 | all |
|  5 | 61,469 | 8 | 19 |
|  6 | 86,882 | 6 | all |
|  7 | 50,032 | 5 | 19 |
|  8 | 22,064 | 2 | 19 |
|  9 | 13,959 | 2 | 7 |
| 10 | 8,112 | 2 | 9 |
| 11 | 57,922 | 6 | all |

## Viewport at a draw

| | all | picture | views |
| --- | ---: | ---: | --- |
| part of the target | 1,454,668 | 195 | all |
| whole target | 590,688 | 124 | all |

## Words in the shaders (different texts)

| | all | picture | views |
| --- | ---: | ---: | --- |
| texture2D | 3,163 |  | all |
| texture | 3,163 |  | all |
| precision | 3,163 |  | all |
| highp | 3,163 |  | all |
| int | 3,163 |  | all |
| sampler2D | 3,163 |  | all |
| samplerCube | 3,163 |  | all |
| sampler3D | 3,163 |  | all |
| sampler2DArray | 3,163 |  | all |
| sampler2DShadow | 3,163 |  | all |
| samplerCubeShadow | 3,163 |  | all |
| sampler2DArrayShadow | 3,163 |  | all |
| isampler2D | 3,163 |  | all |
| isampler3D | 3,163 |  | all |
| isamplerCube | 3,163 |  | all |
| isampler2DArray | 3,163 |  | all |
| usampler2D | 3,163 |  | all |
| usampler3D | 3,163 |  | all |
| usamplerCube | 3,163 |  | all |
| usampler2DArray | 3,163 |  | all |
| const | 2,320 |  | all |
| textureLod | 2,096 |  | all |
| layout | 1,702 |  | all |
| gl_FragDepthEXT | 1,702 |  | all |
| gl_FragDepth | 1,702 |  | all |
| textureCube | 1,702 |  | all |
| texture2DProj | 1,702 |  | all |
| textureProj | 1,702 |  | all |
| texture2DLodEXT | 1,702 |  | all |
| texture2DProjLodEXT | 1,702 |  | all |
| textureProjLod | 1,702 |  | all |
| textureCubeLodEXT | 1,702 |  | all |
| texture2DGradEXT | 1,702 |  | all |
| textureGrad | 1,702 |  | all |
| texture2DProjGradEXT | 1,702 |  | all |
| textureProjGrad | 1,702 |  | all |
| textureCubeGradEXT | 1,702 |  | all |
| gl_FragColor | 1,683 |  | all |
| gl_Position | 1,461 |  | all |
| flat | 1,437 |  | all |
| fwidth | 1,224 |  | all |
| dFdx | 1,184 |  | all |
| dFdy | 1,184 |  | all |
| discard | 743 |  | all |
| ivec2 | 500 |  | all |
| struct | 435 |  | all |
| texelFetch | 424 |  | all |
| textureSize | 392 |  | all |
| gl_FragCoord | 371 |  | all |
| gl_FrontFacing | 318 |  | all |
| gl_DrawID | 163 |  | all |
| texelIndex | 163 |  | all |
| ivec3 | 163 |  | all |
| gl_InstanceID | 163 |  | all |
| gl_VertexID | 163 |  | all |
| texelSpecular | 69 |  | all |
| gl_PointSize | 62 |  | all |
| gl_PointCoord | 62 |  | all |
| packed | 20 |  | all |

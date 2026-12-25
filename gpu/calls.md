# What the city asks of WebGL2

Made on 25 December 2026 by a tool that is gone since, version 06b128b6, 27 views of `tools/switch-views.js` in Chrome for Testing on a Mac: loading, 20 pictures while the camera turns, 60 at rest. Not edited by hand.

**all** counts every call of all views together, **picture** is the most in one picture of one view while the camera turns, **views** says how many views have it, or names them.

## One picture while the camera turns

| View | Passes | Draws | Of them multi draws: pieces | Pipelines | Programs changed | Draws with new uniforms | kB of uniforms, changed draws whole | kB given to uniforms | kB into buffers | Calls | Writes inside a pass |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| aerial-day | 10 | 185 | 24: 102 | 36 | 44 | 136 | 114 | 64 | 104 | 1,868 | 0 |
| aerial-dusk | 8 | 192 | 24: 101 | 40 | 50 | 141 | 116 | 66 | 109 | 1,902 | 0 |
| aurora | 10 | 179 | 33: 664 | 58 | 65 | 116 | 84 | 45 | 50 | 1,577 | 0 |
| bus-driver-rain | 10 | 142 | 18: 207 | 63 | 62 | 94 | 76 | 47 | 40 | 1,607 | 0 |
| coast-lowsun | 10 | 150 | 30: 330 | 48 | 51 | 91 | 78 | 47 | 67 | 1,676 | 0 |
| ferry-deck | 10 | 141 | 28: 199 | 45 | 55 | 94 | 73 | 41 | 30 | 1,378 | 0 |
| forecourt-night | 10 | 176 | 29: 440 | 64 | 67 | 109 | 80 | 44 | 86 | 1,534 | 0 |
| fortress-day | 9 | 149 | 23: 187 | 38 | 38 | 103 | 88 | 51 | 3 | 1,521 | 0 |
| hall | 10 | 141 | 28: 529 | 49 | 53 | 87 | 71 | 40 | 57 | 1,324 | 0 |
| harbour-day | 10 | 183 | 32: 263 | 51 | 61 | 130 | 110 | 62 | 37 | 1,888 | 0 |
| harbour-night | 9 | 194 | 32: 262 | 58 | 71 | 137 | 112 | 64 | 28 | 1,990 | 0 |
| phone-aerial-day | 7 | 144 | 31: 158 | 34 | 36 | 88 | 75 | 42 | 56 | 1,321 | 0 |
| phone-street-day | 7 | 124 | 20: 417 | 50 | 51 | 75 | 66 | 39 | 25 | 1,408 | 0 |
| phone-street-night | 7 | 126 | 20: 419 | 57 | 57 | 79 | 65 | 37 | 10 | 1,358 | 0 |
| rooftop-day | 10 | 188 | 33: 496 | 54 | 58 | 122 | 103 | 60 | 67 | 1,865 | 0 |
| rooftop-night | 11 | 198 | 33: 498 | 62 | 68 | 130 | 105 | 62 | 50 | 1,931 | 0 |
| rooftop-snow | 11 | 197 | 33: 502 | 61 | 69 | 129 | 105 | 62 | 60 | 1,950 | 0 |
| stop-day | 11 | 134 | 18: 414 | 45 | 50 | 87 | 71 | 41 | 50 | 1,481 | 0 |
| stop-dusk | 10 | 137 | 18: 413 | 47 | 52 | 90 | 75 | 43 | 46 | 1,589 | 0 |
| street-day | 9 | 165 | 31: 675 | 57 | 62 | 102 | 92 | 56 | 44 | 1,849 | 0 |
| street-dusk | 11 | 202 | 36: 696 | 69 | 74 | 118 | 95 | 58 | 35 | 1,964 | 0 |
| street-lowsun | 10 | 165 | 31: 674 | 58 | 64 | 103 | 92 | 56 | 43 | 1,835 | 0 |
| street-night | 10 | 170 | 31: 674 | 63 | 70 | 108 | 91 | 55 | 25 | 1,765 | 0 |
| street-rain | 9 | 173 | 31: 674 | 64 | 70 | 109 | 94 | 57 | 25 | 1,895 | 0 |
| street-snow | 10 | 165 | 31: 674 | 58 | 66 | 103 | 92 | 56 | 44 | 1,821 | 0 |
| train-window | 11 | 204 | 42: 312 | 47 | 66 | 133 | 108 | 63 | 160 | 2,102 | 0 |
| tram-seat | 9 | 172 | 35: 278 | 44 | 53 | 106 | 87 | 51 | 88 | 1,759 | 0 |

At rest, one picture: aerial-day 14 draws in 9 passes, aerial-dusk 17 draws in 7 passes, aurora 179 draws in 10 passes, bus-driver-rain 191 draws in 11 passes, coast-lowsun 153 draws in 10 passes, ferry-deck 145 draws in 10 passes, forecourt-night 176 draws in 10 passes, fortress-day 149 draws in 10 passes, hall 141 draws in 10 passes, harbour-day 186 draws in 10 passes, harbour-night 198 draws in 10 passes, phone-aerial-day 15 draws in 9 passes, phone-street-day 125 draws in 10 passes, phone-street-night 131 draws in 10 passes, rooftop-day 186 draws in 10 passes, rooftop-night 195 draws in 10 passes, rooftop-snow 195 draws in 11 passes, stop-day 131 draws in 10 passes, stop-dusk 136 draws in 10 passes, street-day 167 draws in 10 passes, street-dusk 173 draws in 9 passes, street-lowsun 165 draws in 10 passes, street-night 169 draws in 9 passes, street-rain 172 draws in 10 passes, street-snow 165 draws in 10 passes, train-window 155 draws in 9 passes, tram-seat 171 draws in 10 passes.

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
| uniform4fv | 6,023,940 | 434 | all |
| bindTexture | 5,064,841 | 294 | all |
| activeTexture | 4,778,826 | 281 | all |
| bindVertexArray | 2,851,643 | 162 | all |
| uniform1f | 1,912,627 | 146 | all |
| uniformMatrix4fv | 1,909,303 | 187 | all |
| useProgram | 1,513,850 | 74 | all |
| drawElements | 1,298,429 | 115 | all |
| bindBuffer | 1,265,307 | 51 | all |
| bufferSubData | 1,202,697 | 51 | all |
| drawElementsInstanced | 1,018,389 | 61 | all |
| disable | 996,474 | 47 | all |
| enable | 996,420 | 47 | all |
| uniform4f | 903,061 | 47 | all |
| depthMask | 802,719 | 28 | all |
| bindFramebuffer | 665,553 | 26 | all |
| uniform1fv | 637,333 | 65 | all |
| drawArrays | 608,503 | 34 | all |
| WEBGL_multi_draw.multiDrawElementsWEBGL | 510,688 | 41 | all |
| uniform3f | 432,623 | 61 | all |
| scissor | 361,500 | 12 | all |
| uniform2f | 344,616 | 36 | all |
| clear | 335,354 | 10 | all |
| viewport | 321,854 | 11 | all |
| blendFuncSeparate | 284,276 | 20 | all |
| uniform3fv | 248,617 | 20 | all |
| frontFace | 155,381 | 6 | all |
| clearColor | 95,681 | 4 | all |
| uniform1i | 72,534 | 6 | all |
| polygonOffset | 61,590 | 5 | all |
| getActiveUniform | 55,787 |  | all |
| getUniformLocation | 55,787 |  | all |
| blitFramebuffer | 49,736 | 3 | all |
| depthFunc | 39,057 |  | all |
| enableVertexAttribArray | 38,251 |  | all |
| vertexAttribPointer | 38,251 |  | all |
| texParameteri | 35,829 | 4 | all |
| createBuffer | 24,299 |  | all |
| bufferData | 24,299 |  | all |
| getProgramParameter | 19,636 |  | all |
| isContextLost | 14,888 |  | all |
| getSyncParameter | 14,888 |  | all |
| vertexAttribDivisor | 14,344 |  | all |
| createVertexArray | 10,065 |  | all |
| createTexture | 8,115 |  | all |
| getActiveAttrib | 7,607 |  | all |
| getAttribLocation | 7,607 |  | all |
| WEBGL_multi_draw.multiDrawElementsInstancedWEBGL | 7,209 | 1 | 10 |
| texSubImage2D | 6,377 | 1 | all |
| uniformMatrix3fv | 6,152 | 1 | 26 |
| pixelStorei | 6,100 | 2 | all |
| deleteBuffer | 5,810 |  | phone-aerial-day, phone-street-day, phone-street-night |
| texStorage2D | 5,385 |  | all |
| colorMask | 5,187 | 2 | all |
| uniform2fv | 4,852 | 1 | all |
| createShader | 4,746 |  | all |
| shaderSource | 4,746 |  | all |
| compileShader | 4,746 |  | all |
| attachShader | 4,746 |  | all |
| getShaderInfoLog | 4,276 |  | all |
| deleteShader | 4,276 |  | all |
| deleteTexture | 4,184 |  | all |
| bindRenderbuffer | 3,398 |  | all |
| generateMipmap | 3,242 | 1 | all |
| texImage2D | 2,713 |  | all |
| deleteVertexArray | 2,643 |  | phone-aerial-day, phone-street-day, phone-street-night |
| framebufferTexture2D | 2,603 |  | all |
| createFramebuffer | 2,548 |  | all |
| texParameterf | 2,497 |  | all |
| drawBuffers | 2,383 |  | all |
| createProgram | 2,373 |  | all |
| bindAttribLocation | 2,373 |  | all |
| linkProgram | 2,373 |  | all |
| getProgramInfoLog | 2,138 |  | all |
| fenceSync | 2,087 |  | all |
| flush | 2,087 |  | all |
| deleteSync | 2,087 |  | all |
| deleteFramebuffer | 1,801 |  | all |
| createRenderbuffer | 1,699 |  | all |
| framebufferRenderbuffer | 1,699 |  | all |
| deleteRenderbuffer | 1,563 |  | all |
| renderbufferStorage | 1,525 |  | all |
| texSubImage3D | 1,265 |  | all |
| getParameter | 549 |  | all |
| getExtension | 270 |  | all |
| renderbufferStorageMultisample | 174 |  | all |
| texStorage3D | 118 |  | all |
| getShaderPrecisionFormat | 54 |  | all |
| texImage3D | 54 |  | all |
| blendEquationSeparate | 52 |  | 6 |
| vertexAttrib1fv | 51 |  | 26 |
| clearDepth | 27 |  | all |
| clearStencil | 27 |  | all |
| cullFace | 27 |  | all |
| getContextAttributes | 27 |  | all |
| stencilMask | 27 |  | all |
| blendEquation | 23 |  | 23 |

## Draws

| | all | picture | views |
| --- | ---: | ---: | --- |
| drawElementsInstanced TRIANGLES UNSIGNED_SHORT | 869,547 | 54 | all |
| drawElements TRIANGLES UNSIGNED_SHORT, not from the start | 493,515 | 48 | all |
| multiDrawElementsWEBGL TRIANGLES UNSIGNED_SHORT | 423,500 | 37 | all |
| drawElements TRIANGLES UNSIGNED_SHORT | 417,368 | 60 | all |
| drawArrays TRIANGLES | 402,482 | 16 | all |
| drawArrays POINTS | 201,429 | 22 | all |
| drawElements TRIANGLES UNSIGNED_SHORT, empty | 148,269 | 11 | all |
| drawElements TRIANGLES UNSIGNED_INT | 122,288 | 18 | all |
| drawElementsInstanced TRIANGLES UNSIGNED_SHORT, one instance | 97,128 | 7 | 25 |
| multiDrawElementsWEBGL TRIANGLES UNSIGNED_INT | 87,188 | 7 | all |
| drawElements TRIANGLES UNSIGNED_INT, not from the start | 82,508 | 8 | all |
| drawElementsInstanced TRIANGLES UNSIGNED_SHORT, not from the start | 29,123 | 3 | 23 |
| drawElements TRIANGLES UNSIGNED_SHORT, not from the start, empty | 16,040 | 2 | 26 |
| drawElementsInstanced TRIANGLES UNSIGNED_SHORT, one instance, empty | 12,164 | 1 | 13 |
| drawElements TRIANGLES UNSIGNED_INT, not from the start, empty | 10,348 | 3 | 17 |
| drawElementsInstanced TRIANGLES UNSIGNED_SHORT, empty | 8,136 |  | phone-aerial-day, phone-street-day, phone-street-night |
| drawElements TRIANGLES UNSIGNED_INT, empty | 8,093 | 3 | 26 |
| drawArrays POINTS, empty | 4,589 |  | 12 |
| multiDrawElementsInstancedWEBGL TRIANGLES UNSIGNED_SHORT | 3,844 | 1 | 8 |
| drawElementsInstanced TRIANGLES UNSIGNED_INT, not from the start, one instance | 1,909 | 1 | train-window |
| multiDrawElementsInstancedWEBGL TRIANGLES UNSIGNED_INT, one instance | 1,909 | 1 | train-window |
| multiDrawElementsInstancedWEBGL TRIANGLES UNSIGNED_SHORT, one instance | 1,456 | 1 | phone-street-day, phone-street-night, tram-seat |
| drawElementsInstanced TRIANGLES UNSIGNED_SHORT, not from the start, one instance | 382 | 1 | coast-lowsun, phone-street-day, phone-street-night |
| drawArrays TRIANGLES, empty | 3 |  | phone-aerial-day, phone-street-day, phone-street-night |

## Blend

| | all | picture | views |
| --- | ---: | ---: | --- |
| off | 2,756,727 | 168 | all |
| FUNC_ADD ONE ZERO \| alpha FUNC_ADD ONE ONE | 246,389 | 27 | 24 |
| FUNC_ADD SRC_ALPHA ONE_MINUS_SRC_ALPHA \| alpha FUNC_ADD ONE ONE_MINUS_SRC_ALPHA | 178,755 | 9 | all |
| FUNC_ADD ONE ONE_MINUS_SRC_ALPHA | 46,404 | 3 | 15 |
| FUNC_ADD SRC_ALPHA ONE_MINUS_SRC_ALPHA \| alpha FUNC_ADD ZERO ONE_MINUS_SRC_ALPHA | 45,777 | 4 | 22 |
| FUNC_ADD SRC_ALPHA ONE \| alpha FUNC_ADD ONE ONE | 36,661 | 3 | 12 |
| FUNC_ADD ONE ZERO \| alpha FUNC_ADD ZERO ZERO | 31,543 | 4 | 22 |
| FUNC_ADD DST_COLOR ONE \| alpha FUNC_ADD ZERO ONE | 31,418 | 16 | 7 |
| FUNC_ADD ONE ZERO \| alpha FUNC_ADD ZERO ONE | 19,411 |  | 5 |
| FUNC_ADD ONE ONE_MINUS_SRC_ALPHA \| alpha FUNC_ADD ZERO ONE_MINUS_SRC_ALPHA | 18,439 | 2 | 22 |
| FUNC_ADD DST_COLOR ONE | 13,387 | 2 | 11 |
| FUNC_ADD ONE_MINUS_DST_COLOR ONE | 11,202 | 1 | 11 |
| FUNC_ADD ONE ZERO | 5,917 |  | 5 |
| FUNC_ADD ONE ONE \| alpha FUNC_ADD ZERO ONE | 596 | 1 | aurora |
| FUNC_ADD ONE ONE | 568 |  | 19 |
| MAX ONE ONE | 24 |  | aurora, harbour-night |

## Depth

| | all | picture | views |
| --- | ---: | ---: | --- |
| LEQUAL, writes | 2,637,619 | 182 | all |
| LEQUAL, does not write | 469,610 | 30 | all |
| off | 310,557 | 10 | all |
| ALWAYS, writes | 25,432 |  | 5 |

## Raster

| | all | picture | views |
| --- | ---: | ---: | --- |
| cull none, front CCW | 1,700,377 | 116 | all |
| cull BACK, front CCW | 1,583,473 | 103 | all |
| cull BACK, front CW | 131,670 | 6 | 26 |
| cull none, front CW | 27,698 | 2 | 12 |

## Polygon offset (factor, units)

| | all | picture | views |
| --- | ---: | ---: | --- |
| none | 3,147,891 | 197 | all |
| -1, -1 | 87,246 | 3 | 24 |
| 0, -2 | 80,519 | 8 | all |
| 1.6, 1 | 64,955 |  | 19 |
| -1, -4 | 31,418 | 16 | 7 |
| -2, -4 | 22,415 | 2 | 11 |
| -4, -3000 | 6,597 | 2 | 10 |
| -4, -8 | 2,174 | 1 | aurora, forecourt-night, harbour-night |
| 1.1, 3 | 3 |  | ferry-deck |

## Color mask

| | all | picture | views |
| --- | ---: | ---: | --- |
| rgba | 3,375,633 | 202 | all |
| nothing | 67,585 | 3 | 20 |

## Other state at a draw

| | all | picture | views |
| --- | ---: | ---: | --- |
| none | 2,959,457 | 177 | all |
| SAMPLE_ALPHA_TO_COVERAGE | 396,590 | 28 | all |
| SCISSOR_TEST | 87,171 | 29 | all |

## Targets of draws

| | all | picture | views |
| --- | ---: | ---: | --- |
| color0:RGBA8 depth:DEPTH_COMPONENT24 x4 | 3,005,368 | 195 | all |
| color0:RGBA8 | 225,012 | 7 | all |
| color0:R8 depth:DEPTH_COMPONENT16 | 64,955 |  | 19 |
| color0:R16F depth:DEPTH_COMPONENT24 | 56,352 | 28 | 19 |
| canvas | 40,186 | 1 | all |
| color0:RGBA8 color1:RGBA8 color2:RGBA8 color3:RG16F | 19,782 | 1 | 24 |
| color0:RGB10_A2 | 19,678 | 1 | 24 |
| color0:RGBA8 depth:DEPTH_COMPONENT24 | 5,917 |  | 5 |
| color0:RGBA16F | 4,244 | 1 | all |
| color0:R16F | 1,721 |  | 19 |
| color0:R8 depth:DEPTH_COMPONENT24 | 3 |  | ferry-deck |

## Passes

| | all | picture | views |
| --- | ---: | ---: | --- |
| color0:RGBA8, clear COLOR+DEPTH+STENCIL | 195,682 | 5 | all |
| color0:RGBA8 depth:DEPTH_COMPONENT24 x4, clear COLOR+DEPTH+STENCIL | 47,946 | 2 | all |
| canvas, clear COLOR+DEPTH+STENCIL | 40,120 | 1 | all |
| color0:RGBA8, not cleared | 29,330 | 2 | all |
| color0:RGBA8 color1:RGBA8 color2:RGBA8 color3:RG16F, clear COLOR+DEPTH+STENCIL | 19,782 | 1 | 24 |
| color0:RGB10_A2, clear COLOR+DEPTH+STENCIL | 19,678 | 1 | 24 |
| color0:RGBA8 depth:DEPTH_COMPONENT24, clear COLOR+DEPTH+STENCIL | 5,917 |  | 5 |
| color0:RGBA16F, not cleared | 3,286 | 1 | all |
| color0:R16F depth:DEPTH_COMPONENT24, clear COLOR+DEPTH+STENCIL | 2,704 | 1 | 19 |
| color0:R16F, clear COLOR+DEPTH+STENCIL | 1,721 |  | 19 |
| color0:R8 depth:DEPTH_COMPONENT16, clear COLOR+DEPTH+STENCIL | 1,633 |  | 19 |
| color0:RGBA8 depth:DEPTH_COMPONENT24 x4, not cleared | 260 |  | 20 |
| color0:RGBA16F, clear COLOR+DEPTH+STENCIL | 168 |  | 19 |
| canvas, not cleared | 18 |  | phone-aerial-day, phone-street-night |
| color0:R8 depth:DEPTH_COMPONENT24, clear COLOR+DEPTH+STENCIL | 3 |  | ferry-deck |

## Vertex attributes

| | all | picture | views |
| --- | ---: | ---: | --- |
| vec3 <- 3 x FLOAT | 4,894,873 | 293 | all |
| mat4 <- 4 x FLOAT, per instance | 2,984,828 | 180 | all |
| vec2 <- 2 x FLOAT | 1,514,079 | 99 | all |
| float <- 1 x FLOAT | 827,875 | 71 | all |
| vec3 <- 3 x FLOAT, per instance | 800,890 | 55 | all |
| vec4 <- 4 x FLOAT, per instance | 769,673 | 43 | all |
| vec4 <- 4 x FLOAT | 698,958 | 37 | all |
| vec3 <- 4 x BYTE normalised | 564,174 | 46 | all |
| float <- 1 x UNSIGNED_BYTE, ODD stride 1 | 432,738 | 24 | all |
| vec2 <- 2 x FLOAT, per instance | 293,040 | 15 | all |
| vec4 <- 4 x UNSIGNED_BYTE, per instance | 220,301 | 11 | 26 |
| vec3 <- 3 x BYTE normalised, ODD stride 3 | 183,792 | 26 | all |
| vec4 <- 4 x BYTE normalised | 180,444 | 17 | 25 |
| vec4 <- 4 x UNSIGNED_BYTE normalised | 155,922 | 17 | 24 |
| float <- 1 x FLOAT, per instance | 148,776 | 10 | all |
| vec4 <- 4 x UNSIGNED_BYTE | 140,669 | 15 | all |
| vec2 <- 2 x BYTE normalised, ODD stride 2 | 129,624 | 10 | all |
| float <- constant 0 | 73,285 | 2 | 26 |
| vec2 <- 2 x HALF_FLOAT | 60,743 | 7 | all |
| vec2 <- 2 x UNSIGNED_BYTE normalised, ODD stride 2 | 35,280 | 2 | all |
| vec2 <- 2 x UNSIGNED_BYTE, ODD stride 2 | 26,417 | 3 | all |
| vec2 <- 2 x UNSIGNED_SHORT normalised | 15,388 | 2 | 23 |
| float <- 1 x UNSIGNED_BYTE, per instance, ODD stride 1 | 3,767 | 1 | 6 |
| vec4 <- 4 x BYTE | 2,340 | 2 | 4 |

## Textures at a draw

| | all | picture | views |
| --- | ---: | ---: | --- |
| SAMPLER_2D <- RGBA8, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 3,613,922 | 290 | all |
| SAMPLER_2D <- RGBA8, LINEAR_MIPMAP_LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 2,774,784 | 185 | all |
| SAMPLER_2D <- RGBA, NEAREST/NEAREST, REPEAT/REPEAT | 2,768,755 | 365 | all |
| SAMPLER_2D <- RGBA16F, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 1,708,737 | 173 | all |
| SAMPLER_2D_SHADOW <- DEPTH_COMPONENT16, LINEAR/LINEAR, REPEAT/REPEAT, compare LEQUAL | 1,586,543 | 166 | 19 |
| SAMPLER_2D <- RGBA8, LINEAR_MIPMAP_LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE, anisotropy | 1,268,251 | 82 | all |
| SAMPLER_2D <- RGBA32F, NEAREST/NEAREST, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 1,268,228 | 116 | all |
| SAMPLER_2D <- R8, LINEAR_MIPMAP_LINEAR/LINEAR, REPEAT/REPEAT | 1,161,046 | 98 | all |
| SAMPLER_2D_SHADOW <- DEPTH_COMPONENT24, NEAREST/NEAREST, CLAMP_TO_EDGE/CLAMP_TO_EDGE, compare ALWAYS | 968,963 | 161 | 8 |
| SAMPLER_2D <- RGBA8, LINEAR_MIPMAP_LINEAR/LINEAR, REPEAT/CLAMP_TO_EDGE, anisotropy | 943,161 | 39 | all |
| SAMPLER_2D <- R8, LINEAR_MIPMAP_LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE, anisotropy | 647,775 | 66 | all |
| SAMPLER_2D <- RG8, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 644,737 | 68 | all |
| SAMPLER_2D_ARRAY <- RGBA8, LINEAR_MIPMAP_LINEAR/LINEAR, REPEAT/REPEAT, anisotropy | 607,937 | 46 | 24 |
| SAMPLER_2D <- RGBA8, LINEAR_MIPMAP_LINEAR/LINEAR, REPEAT/REPEAT, anisotropy | 213,233 | 26 | 26 |
| SAMPLER_2D <- DEPTH_COMPONENT24, NEAREST/NEAREST, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 163,381 | 5 | all |
| SAMPLER_2D_ARRAY <- RGBA8, LINEAR_MIPMAP_LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE, anisotropy | 114,174 | 8 | 23 |
| SAMPLER_2D <- RGB5_A1, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 92,944 | 9 | all |
| SAMPLER_CUBE <- RGBA, NEAREST/NEAREST, REPEAT/REPEAT | 88,454 | 6 | 22 |
| SAMPLER_2D <- RGBA8, NEAREST/NEAREST, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 75,396 | 20 | all |
| SAMPLER_2D_ARRAY <- RGBA8, NEAREST/NEAREST, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 66,588 | 43 | 10 |
| SAMPLER_2D <- RGB10_A2, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 59,194 | 3 | 24 |
| SAMPLER_2D <- RGBA8, LINEAR_MIPMAP_LINEAR/LINEAR, REPEAT/REPEAT | 49,721 | 17 | phone-aerial-day, phone-street-day, phone-street-night |
| SAMPLER_2D <- SRGB8_ALPHA8, LINEAR_MIPMAP_LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 33,073 | 3 | 12 |
| SAMPLER_3D <- RGBA8, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE/CLAMP_TO_EDGE | 32,161 | 3 | 12 |
| SAMPLER_2D <- RG8, LINEAR_MIPMAP_LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 31,970 | 4 | 25 |
| SAMPLER_3D <- RG8, LINEAR_MIPMAP_LINEAR/LINEAR, REPEAT/REPEAT/REPEAT | 27,311 | 1 | all |
| SAMPLER_2D <- RG16F, NEAREST/NEAREST, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 19,678 | 1 | 24 |
| SAMPLER_2D <- SRGB8_ALPHA8, LINEAR_MIPMAP_LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE, anisotropy | 19,027 | 6 | bus-driver-rain, train-window, tram-seat |
| SAMPLER_2D <- R8, NEAREST/NEAREST, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 14,430 | 11 | 19 |
| SAMPLER_CUBE <- RGBA8, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 12,520 | 4 | 4 |
| SAMPLER_2D_ARRAY <- R8, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 10,582 | 2 | 11 |
| SAMPLER_2D <- R16F, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 7,777 | 3 | 19 |
| SAMPLER_3D <- RGBA, NEAREST/NEAREST, REPEAT/REPEAT/REPEAT | 912 |  | 11 |
| SAMPLER_2D_SHADOW <- DEPTH_COMPONENT24, LINEAR/LINEAR, CLAMP_TO_EDGE/CLAMP_TO_EDGE, compare LEQUAL | 711 | 1 | ferry-deck |
| SAMPLER_2D <- R16F, NEAREST/NEAREST, CLAMP_TO_EDGE/CLAMP_TO_EDGE | 169 |  | 19 |

## Blits

| | all | picture | views |
| --- | ---: | ---: | --- |
| COLOR+DEPTH NEAREST, color0:RGBA8 depth:DEPTH_COMPONENT24 x4 -> color0:RGBA8 depth:DEPTH_COMPONENT24, same size | 48,206 | 2 | all |
| COLOR NEAREST, color0:RGBA8 depth:DEPTH_COMPONENT24 -> color0:RGBA8 of TEXTURE_CUBE_MAP depth:DEPTH_COMPONENT24, same size | 1,530 | 1 | 4 |

## Buffer uploads

| | all | picture | views |
| --- | ---: | ---: | --- |
| bufferSubData ARRAY_BUFFER from Float32Array | 1,019,063 | 44 | all |
| bufferSubData ARRAY_BUFFER from Uint8Array | 179,673 | 8 | all |
| bufferData ARRAY_BUFFER STATIC_DRAW from Float32Array | 15,861 |  | all |
| bufferData ELEMENT_ARRAY_BUFFER STATIC_DRAW from Uint16Array | 2,859 |  | all |
| bufferSubData ELEMENT_ARRAY_BUFFER from Uint32Array | 1,277 | 1 | all |
| bufferSubData ARRAY_BUFFER from Int8Array | 1,192 | 1 | 23 |
| bufferSubData ARRAY_BUFFER from Uint16Array | 1,192 | 1 | 23 |
| bufferData ARRAY_BUFFER DYNAMIC_DRAW from Float32Array | 1,163 |  | all |
| bufferData ARRAY_BUFFER STATIC_DRAW from Int8Array | 1,137 |  | all |
| bufferData ELEMENT_ARRAY_BUFFER STATIC_DRAW from Uint16Array, ODD length | 953 |  | all |
| bufferData ARRAY_BUFFER STATIC_DRAW from Uint8Array | 772 |  | all |
| bufferData ARRAY_BUFFER STATIC_DRAW from Int8Array, ODD length | 690 |  | all |
| bufferData ELEMENT_ARRAY_BUFFER STATIC_DRAW from Uint32Array | 358 |  | all |
| bufferData ARRAY_BUFFER STATIC_DRAW from Uint8Array, ODD length | 303 |  | all |
| bufferSubData ELEMENT_ARRAY_BUFFER from Uint16Array, ODD place or length | 165 |  | all |
| bufferSubData ELEMENT_ARRAY_BUFFER from Uint16Array | 135 |  | all |
| bufferData ARRAY_BUFFER STATIC_DRAW from Uint16Array | 111 |  | all |
| bufferData ARRAY_BUFFER DYNAMIC_DRAW from Int8Array | 23 |  | 23 |
| bufferData ARRAY_BUFFER DYNAMIC_DRAW from Uint8Array | 23 |  | 23 |
| bufferData ARRAY_BUFFER DYNAMIC_DRAW from Uint16Array | 23 |  | 23 |
| bufferData ELEMENT_ARRAY_BUFFER DYNAMIC_DRAW from Uint32Array | 23 |  | 23 |

## Bytes of uniforms of one program

| | all | picture | views |
| --- | ---: | ---: | --- |
| up to 1024 | 728 |  | all |
| up to 256 | 747 |  | all |
| up to 4096 | 331 |  | all |

## Clear colors

| | all | picture | views |
| --- | ---: | ---: | --- |
| 0, 0, 0, 1 | 47,854 | 2 | all |
| 0.367, 0.554, 0.729, 1 | 19,913 | 1 | 12 |
| 0.031, 0.07, 0.162, 1 | 14,255 | 1 | 8 |
| 0, 0, 0, 0 | 7,705 | 1 | 14 |
| 0.389, 0.541, 0.698, 1 | 3,280 | 1 | coast-lowsun, street-lowsun, train-window |
| 0.13, 0.139, 0.308, 1 | 2,674 | 1 | 4 |

## Clears

| | all | picture | views |
| --- | ---: | ---: | --- |
| clear COLOR+DEPTH+STENCIL | 332,650 | 10 | all |
| clear COLOR+DEPTH+STENCIL, scissor | 2,704 | 1 | 19 |

## Extensions

| | all | picture | views |
| --- | ---: | ---: | --- |
| EXT_color_buffer_float: there | 27 |  | all |
| WEBGL_clip_cull_distance: there | 27 |  | all |
| OES_texture_float_linear: there | 27 |  | all |
| EXT_color_buffer_half_float: there | 27 |  | all |
| WEBGL_multisampled_render_to_texture: not there | 27 |  | all |
| WEBGL_render_shared_exponent: there | 27 |  | all |
| WEBGL_debug_renderer_info: there | 27 |  | all |
| WEBGL_multi_draw: there | 27 |  | all |
| KHR_parallel_shader_compile: there | 27 |  | all |
| EXT_texture_filter_anisotropic: there | 27 |  | all |

## Mip levels made

| | all | picture | views |
| --- | ---: | ---: | --- |
| TEXTURE_2D RGBA8, size no power of two | 2,117 |  | all |
| TEXTURE_2D R8, size no power of two | 540 |  | all |
| TEXTURE_2D RGBA8 | 368 |  | all |
| TEXTURE_2D R8 | 93 |  | all |
| TEXTURE_2D_ARRAY RGBA8 | 50 |  | 24 |
| TEXTURE_3D RG8 | 27 |  | all |
| TEXTURE_2D RG8, size no power of two | 27 |  | all |
| TEXTURE_2D SRGB8_ALPHA8, size no power of two | 20 | 1 | 13 |

## Other values

| | all | picture | views |
| --- | ---: | ---: | --- |
| drawBuffers COLOR_ATTACHMENT0 | 2,308 |  | all |
| drawBuffers COLOR_ATTACHMENT0 COLOR_ATTACHMENT1 COLOR_ATTACHMENT2 COLOR_ATTACHMENT3 | 48 |  | 24 |
| getContext webgl2 {"alpha":true,"depth":false,"stencil":false,"antialias":false,"premultipliedAlpha":true,"preserveDrawingBuffer":false,"powerPreference":"default","failIfMajorPerformanceCaveat":false} | 27 |  | all |
| clearDepth 1 | 27 |  | all |
| clearStencil 0 | 27 |  | all |
| drawBuffers BACK | 27 |  | all |

## Pieces of one multi draw

| | all | picture | views |
| --- | ---: | ---: | --- |
| 1 | 93,787 | 10 | all |
| 17 to 64 | 67,287 | 8 | all |
| 2 to 4 | 195,709 | 18 | all |
| 5 to 16 | 135,878 | 11 | all |
| more | 25,236 | 3 | 23 |

## PixelStorei

| | all | picture | views |
| --- | ---: | ---: | --- |
| UNPACK_ALIGNMENT = 4 | 1,241 | 1 | all |
| UNPACK_ALIGNMENT = 1 | 1,236 |  | all |
| UNPACK_ROW_LENGTH = 0 | 562 |  | 18 |
| UNPACK_IMAGE_HEIGHT = 0 | 562 |  | 18 |
| UNPACK_FLIP_Y_WEBGL = 0 | 362 |  | all |
| UNPACK_FLIP_Y_WEBGL = 1 | 337 | 1 | all |
| UNPACK_ROW_LENGTH = 1024 | 286 |  | 13 |
| UNPACK_IMAGE_HEIGHT = 784 | 286 |  | 13 |
| UNPACK_ROW_LENGTH = 1536 | 276 |  | 12 |
| UNPACK_IMAGE_HEIGHT = 1536 | 276 |  | 12 |
| UNPACK_SKIP_ROWS = 0 | 248 |  | 18 |
| UNPACK_PREMULTIPLY_ALPHA_WEBGL = 0 | 81 |  | all |
| UNPACK_PREMULTIPLY_ALPHA_WEBGL = 1 | 54 |  | all |
| UNPACK_SKIP_ROWS = 256 | 46 |  | 12 |
| UNPACK_SKIP_ROWS = 512 | 46 |  | 12 |
| UNPACK_SKIP_ROWS = 768 | 46 |  | 12 |
| UNPACK_SKIP_ROWS = 1024 | 46 |  | 12 |
| UNPACK_SKIP_ROWS = 1280 | 46 |  | 12 |
| UNPACK_COLORSPACE_CONVERSION_WEBGL = 0 | 27 |  | all |
| UNPACK_SKIP_PIXELS = 0 | 18 |  | 18 |
| UNPACK_SKIP_IMAGES = 0 | 18 |  | 18 |

## Render buffers

| | all | picture | views |
| --- | ---: | ---: | --- |
| DEPTH_COMPONENT24 | 1,525 |  | all |
| RGBA8 x4 | 87 |  | all |
| DEPTH_COMPONENT24 x4 | 87 |  | all |

## Texture parameters

| | all | picture | views |
| --- | ---: | ---: | --- |
| TEXTURE_WRAP_T = CLAMP_TO_EDGE | 8,662 | 1 | all |
| TEXTURE_WRAP_S = CLAMP_TO_EDGE | 8,407 | 1 | all |
| TEXTURE_MAG_FILTER = LINEAR | 6,778 | 1 | all |
| TEXTURE_MIN_FILTER = LINEAR | 3,950 |  | all |
| TEXTURE_MIN_FILTER = LINEAR_MIPMAP_LINEAR | 2,828 | 1 | all |
| TEXTURE_MIN_FILTER = NEAREST | 2,189 |  | all |
| TEXTURE_MAG_FILTER = NEAREST | 2,189 |  | all |
| TEXTURE_MAX_ANISOTROPY_EXT = 4 | 1,882 |  | all |
| TEXTURE_MAX_ANISOTROPY_EXT = 8 | 562 |  | all |
| TEXTURE_WRAP_S = REPEAT | 452 |  | all |
| TEXTURE_WRAP_T = REPEAT | 197 |  | all |
| TEXTURE_WRAP_R = CLAMP_TO_EDGE | 94 |  | all |
| TEXTURE_MAX_ANISOTROPY_EXT = 2 | 53 |  | all |
| TEXTURE_COMPARE_MODE = COMPARE_REF_TO_TEXTURE | 28 |  | all |
| TEXTURE_WRAP_R = REPEAT | 27 |  | all |
| TEXTURE_COMPARE_FUNC = LEQUAL | 20 |  | 19 |
| TEXTURE_COMPARE_FUNC = ALWAYS | 8 |  | 8 |

## Texture uploads

| | all | picture | views |
| --- | ---: | ---: | --- |
| texSubImage2D TEXTURE_2D RGBA32F from RGBA FLOAT in Float32Array; no color conversion, alignment 1 | 1,475 |  | all |
| texImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in nothing; no color conversion, alignment 1 | 1,460 |  | all |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in ImageBitmap; no color conversion | 1,394 |  | all |
| texSubImage2D TEXTURE_2D R8 from RED UNSIGNED_BYTE in Uint8Array; no color conversion, alignment 1 | 1,041 |  | all |
| texSubImage3D TEXTURE_2D_ARRAY RGBA8 from RGBA UNSIGNED_BYTE in Uint8Array, a part; no color conversion, alignment 1 | 897 |  | 23 |
| texSubImage2D TEXTURE_2D RG8 from RG UNSIGNED_BYTE in Uint8Array; no color conversion, alignment 1 | 777 |  | all |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in Uint8Array; no color conversion, alignment 1 | 593 |  | all |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in HTMLCanvasElement; flip y, no color conversion | 406 |  | all |
| texImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in nothing; no color conversion | 354 |  | all |
| texImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in nothing; flip y, no color conversion | 315 |  | all |
| texSubImage3D TEXTURE_2D_ARRAY R8 from RED UNSIGNED_BYTE in ImageBitmap, a part; no color conversion, alignment 1, row length, image height | 286 |  | 13 |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in ImageBitmap, a part; flip y, no color conversion, row length, image height, skip | 230 |  | 12 |
| texSubImage2D TEXTURE_2D R16F from RED HALF_FLOAT in Uint16Array; no color conversion, alignment 1 | 169 |  | 19 |
| texImage2D TEXTURE_CUBE_MAP RGBA from RGBA UNSIGNED_BYTE in Uint8Array | 162 |  | all |
| texSubImage2D TEXTURE_2D RGB5_A1 from RGBA UNSIGNED_SHORT_5_5_5_1 in Uint16Array; no color conversion, alignment 1 | 106 |  | all |
| texImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in nothing | 81 |  | all |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in ImageBitmap; flip y, no color conversion | 60 |  | 22 |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in ImageBitmap, a part; flip y, no color conversion, row length, image height | 46 |  | 12 |
| texImage2D TEXTURE_2D R16F from RED HALF_FLOAT in nothing; no color conversion | 35 |  | 19 |
| texImage2D TEXTURE_2D RGB10_A2 from RGBA UNSIGNED_INT_2_10_10_10_REV in nothing; flip y, no color conversion | 34 |  | 20 |
| texImage2D TEXTURE_2D R16F from RED HALF_FLOAT in nothing; no color conversion, alignment 1 | 34 |  | 17 |
| texSubImage3D TEXTURE_2D_ARRAY RGBA8 from RGBA UNSIGNED_BYTE in Uint8Array; no color conversion, alignment 1 | 34 |  | all |
| texImage2D TEXTURE_2D RGB10_A2 from RGBA UNSIGNED_INT_2_10_10_10_REV in nothing; no color conversion, alignment 1 | 30 |  | 15 |
| texImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in nothing; flip y, premultiply, no color conversion | 28 |  | 13 |
| texImage2D TEXTURE_2D RGBA from RGBA UNSIGNED_BYTE in Uint8Array | 27 |  | all |
| texImage3D TEXTURE_2D_ARRAY RGBA from RGBA UNSIGNED_BYTE in Uint8Array | 27 |  | all |
| texImage3D TEXTURE_3D RGBA from RGBA UNSIGNED_BYTE in Uint8Array | 27 |  | all |
| texImage2D TEXTURE_2D RGBA16F from RGBA HALF_FLOAT in nothing | 27 |  | all |
| texImage2D TEXTURE_2D RG16F from RG HALF_FLOAT in nothing; flip y, no color conversion | 27 |  | 20 |
| texSubImage3D TEXTURE_3D RG8 from RG UNSIGNED_BYTE in Uint8Array; no color conversion, alignment 1 | 27 |  | all |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in HTMLCanvasElement; flip y, premultiply, no color conversion | 27 |  | all |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in HTMLImageElement; flip y, premultiply, no color conversion | 27 |  | all |
| texImage2D TEXTURE_CUBE_MAP RGBA8 from RGBA UNSIGNED_BYTE in nothing; no color conversion | 24 |  | 4 |
| texSubImage3D TEXTURE_3D RGBA8 from RGBA UNSIGNED_BYTE in Uint8Array; no color conversion, alignment 1 | 21 |  | 12 |
| texImage2D TEXTURE_2D R8 from RED UNSIGNED_BYTE in nothing; no color conversion | 20 |  | 19 |
| texSubImage2D TEXTURE_2D SRGB8_ALPHA8 from RGBA UNSIGNED_BYTE in HTMLCanvasElement; flip y, no color conversion | 20 | 1 | 13 |
| texImage2D TEXTURE_2D RG16F from RG HALF_FLOAT in nothing; no color conversion, alignment 1 | 16 |  | 14 |
| texImage2D TEXTURE_2D RGBA16F from RGBA HALF_FLOAT in nothing; no color conversion, alignment 1 | 12 |  | 12 |
| texImage2D TEXTURE_2D R16F from RED HALF_FLOAT in nothing; flip y, no color conversion | 7 |  | 4 |
| texImage2D TEXTURE_2D RGBA16F from RGBA HALF_FLOAT in nothing; flip y, no color conversion | 6 |  | 6 |
| texImage2D TEXTURE_2D RGB10_A2 from RGBA UNSIGNED_INT_2_10_10_10_REV in nothing; no color conversion | 6 |  | 5 |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in ImageBitmap; flip y, premultiply, no color conversion | 5 |  | 4 |
| texImage2D TEXTURE_2D RG16F from RG HALF_FLOAT in nothing; no color conversion | 4 |  | 4 |
| texImage2D TEXTURE_2D RGB10_A2 from RGBA UNSIGNED_INT_2_10_10_10_REV in nothing; flip y, premultiply, no color conversion | 2 |  | aurora |
| texImage2D TEXTURE_2D RG16F from RG HALF_FLOAT in nothing; flip y, premultiply, no color conversion | 1 |  | aurora |
| texSubImage2D TEXTURE_2D RGBA8 from RGBA UNSIGNED_BYTE in HTMLImageElement; flip y, no color conversion | 1 |  | ferry-deck |
| texImage2D TEXTURE_2D RGBA16F from RGBA HALF_FLOAT in nothing; no color conversion | 1 |  | hall |

## Textures made

| | all | picture | views |
| --- | ---: | ---: | --- |
| texStorage2D TEXTURE_2D RGBA8, with levels, size no power of two | 1,588 |  | all |
| texStorage2D TEXTURE_2D RGBA32F, size no power of two | 1,295 |  | all |
| texStorage2D TEXTURE_2D RG8, size no power of two | 750 |  | all |
| texStorage2D TEXTURE_2D R8, with levels, size no power of two | 540 |  | all |
| texStorage2D TEXTURE_2D R8 | 408 |  | 25 |
| texStorage2D TEXTURE_2D RGBA8, with levels | 310 |  | all |
| texStorage2D TEXTURE_2D RGB5_A1, size no power of two | 106 |  | all |
| texStorage2D TEXTURE_2D R8, with levels | 93 |  | all |
| texStorage2D TEXTURE_2D RGBA32F | 66 |  | all |
| texStorage2D TEXTURE_2D RGBA8 | 54 |  | all |
| texStorage3D TEXTURE_2D_ARRAY RGBA8, with levels | 47 |  | 24 |
| texStorage2D TEXTURE_2D DEPTH_COMPONENT24 | 36 |  | all |
| texStorage2D TEXTURE_2D DEPTH_COMPONENT24, size no power of two | 32 |  | all |
| texStorage2D TEXTURE_2D RGBA8, size no power of two | 27 |  | all |
| texStorage3D TEXTURE_3D RG8, with levels | 27 |  | all |
| texStorage2D TEXTURE_2D RG8, with levels, size no power of two | 27 |  | all |
| texStorage3D TEXTURE_3D RGBA8, size no power of two | 21 |  | 12 |
| texStorage2D TEXTURE_2D DEPTH_COMPONENT16 | 19 |  | 19 |
| texStorage2D TEXTURE_2D R16F, size no power of two | 19 |  | 19 |
| texStorage2D TEXTURE_2D SRGB8_ALPHA8, with levels, size no power of two | 15 |  | 13 |
| texStorage3D TEXTURE_2D_ARRAY R8, size no power of two | 13 |  | 13 |
| texStorage3D TEXTURE_2D_ARRAY RGBA8 | 10 |  | 10 |

## Textures of one program

| | all | picture | views |
| --- | ---: | ---: | --- |
|  0 | 322 |  | all |
|  1 | 251 |  | all |
|  2 | 152 |  | all |
|  3 | 124 |  | all |
|  4 | 140 |  | all |
|  5 | 189 |  | all |
|  6 | 186 |  | all |
|  7 | 60 |  | 26 |
|  8 | 94 |  | 26 |
|  9 | 58 |  | all |
| 10 | 99 |  | all |
| 11 | 51 |  | 26 |
| 12 | 5 |  | 5 |
| 13 | 1 |  | ferry-deck |
| 14 | 28 |  | all |
| 15 | 25 |  | 25 |
| 16 | 21 |  | 12 |

## Uniform calls

| | all | picture | views |
| --- | ---: | ---: | --- |
| uniform4fv of Float32Array | 6,023,915 | 434 | all |
| uniform1f | 1,912,627 | 146 | all |
| uniformMatrix4fv of Float32Array | 1,909,303 | 187 | all |
| uniform4f | 903,061 | 47 | all |
| uniform1fv of Float32Array | 490,483 | 49 | all |
| uniform3f | 432,623 | 61 | all |
| uniform2f | 344,616 | 36 | all |
| uniform3fv of Float32Array | 248,554 | 20 | all |
| uniform1fv of Array | 146,850 | 16 | all |
| uniform1i | 72,534 | 6 | all |
| uniformMatrix3fv of Float32Array | 6,152 | 1 | 26 |
| uniform2fv of Float32Array | 4,828 | 1 | all |
| uniform3fv of Array | 63 |  | all |
| uniform4fv of Array | 25 |  | 25 |
| uniform2fv of Array | 24 |  | 24 |

## Uniforms of the programs

| | all | picture | views |
| --- | ---: | ---: | --- |
| vec3 | 8,737 |  | all |
| float | 6,927 |  | all |
| SAMPLER_2D | 6,679 |  | all |
| vec2 | 5,662 |  | all |
| mat4 | 4,691 |  | all |
| vec4 | 4,153 |  | all |
| vec4[9] | 3,012 |  | all |
| bool | 1,600 |  | all |
| int | 1,286 |  | all |
| SAMPLER_2D_SHADOW | 957 |  | all |
| vec4[3] | 802 |  | all |
| SAMPLER_2D_ARRAY | 210 |  | all |
| float[3] | 188 |  | all |
| vec4[2] | 127 |  | all |
| float[4] | 125 |  | all |
| vec3[3] | 119 |  | all |
| float[2] | 102 |  | all |
| SAMPLER_3D | 75 |  | all |
| vec4[16] | 70 |  | 24 |
| vec4[4] | 52 |  | all |
| vec4[64] | 52 |  | all |
| SAMPLER_CUBE | 48 |  | 26 |
| vec4[5] | 42 |  | 21 |
| vec3[5] | 42 |  | 21 |
| mat3 | 33 |  | 26 |
| float[16] | 24 |  | 24 |
| vec3[15] | 18 |  | 11 |
| float[22] | 18 |  | 11 |
| vec3[36] | 13 |  | 13 |
| vec3[18] | 9 |  | 9 |
| float[5] | 1 |  | train-window |

## Values of activeTexture

| | all | picture | views |
| --- | ---: | ---: | --- |
| TEXTURE1 | 715,711 | 45 | all |
| TEXTURE5 | 637,577 | 42 | all |
| TEXTURE4 | 568,975 | 27 | all |
| TEXTURE2 | 538,031 | 27 | all |
| TEXTURE6 | 412,221 | 24 | all |
| TEXTURE8 | 406,886 | 39 | all |
| TEXTURE7 | 377,025 | 27 | all |
| TEXTURE0 | 346,284 | 12 | all |
| TEXTURE3 | 340,532 | 24 | all |
| TEXTURE9 | 227,105 | 17 | all |
| TEXTURE10 | 87,448 | 4 | all |
| TEXTURE11 | 45,133 | 3 | all |
| TEXTURE13 | 34,183 | 3 | all |
| TEXTURE12 | 23,481 | 2 | all |
| TEXTURE14 | 18,195 | 2 | 26 |
| TEXTURE31 | 27 |  | all |
| TEXTURE15 | 12 |  | 12 |

## Values of blendEquation

| | all | picture | views |
| --- | ---: | ---: | --- |
| FUNC_ADD | 23 |  | 23 |

## Values of createShader

| | all | picture | views |
| --- | ---: | ---: | --- |
| VERTEX_SHADER | 2,373 |  | all |
| FRAGMENT_SHADER | 2,373 |  | all |

## Values of cullFace

| | all | picture | views |
| --- | ---: | ---: | --- |
| BACK | 27 |  | all |

## Values of depthFunc

| | all | picture | views |
| --- | ---: | ---: | --- |
| LEQUAL | 19,542 |  | all |
| ALWAYS | 19,515 |  | 5 |

## Values of disable

| | all | picture | views |
| --- | ---: | ---: | --- |
| DEPTH_TEST | 310,095 | 10 | all |
| CULL_FACE | 262,153 | 15 | all |
| SAMPLE_ALPHA_TO_COVERAGE | 152,391 | 11 | all |
| BLEND | 151,295 | 12 | all |
| POLYGON_OFFSET_FILL | 87,158 | 6 | all |
| SCISSOR_TEST | 33,355 | 2 | all |
| STENCIL_TEST | 27 |  | all |

## Values of enable

| | all | picture | views |
| --- | ---: | ---: | --- |
| DEPTH_TEST | 310,122 | 10 | all |
| CULL_FACE | 262,180 | 15 | all |
| SAMPLE_ALPHA_TO_COVERAGE | 152,364 | 11 | all |
| BLEND | 151,295 | 12 | all |
| POLYGON_OFFSET_FILL | 87,131 | 6 | all |
| SCISSOR_TEST | 33,328 | 2 | all |

## Values of fenceSync

| | all | picture | views |
| --- | ---: | ---: | --- |
| SYNC_GPU_COMMANDS_COMPLETE | 2,087 |  | all |

## Values of frontFace

| | all | picture | views |
| --- | ---: | ---: | --- |
| CCW | 77,704 | 3 | all |
| CW | 77,677 | 3 | 26 |

## Values of getExtension

| | all | picture | views |
| --- | ---: | ---: | --- |
| EXT_color_buffer_float | 27 |  | all |
| WEBGL_clip_cull_distance | 27 |  | all |
| OES_texture_float_linear | 27 |  | all |
| EXT_color_buffer_half_float | 27 |  | all |
| WEBGL_multisampled_render_to_texture | 27 |  | all |
| WEBGL_render_shared_exponent | 27 |  | all |
| WEBGL_debug_renderer_info | 27 |  | all |
| WEBGL_multi_draw | 27 |  | all |
| KHR_parallel_shader_compile | 27 |  | all |
| EXT_texture_filter_anisotropic | 27 |  | all |

## Values of getParameter

| | all | picture | views |
| --- | ---: | ---: | --- |
| MAX_VERTEX_ATTRIBS | 54 |  | all |
| MAX_TEXTURE_IMAGE_UNITS | 27 |  | all |
| MAX_VERTEX_TEXTURE_IMAGE_UNITS | 27 |  | all |
| MAX_TEXTURE_SIZE | 27 |  | all |
| MAX_CUBE_MAP_TEXTURE_SIZE | 27 |  | all |
| MAX_VERTEX_UNIFORM_VECTORS | 27 |  | all |
| MAX_VARYING_VECTORS | 27 |  | all |
| MAX_FRAGMENT_UNIFORM_VECTORS | 27 |  | all |
| MAX_SAMPLES | 27 |  | all |
| SAMPLES | 27 |  | all |
| MAX_COMBINED_TEXTURE_IMAGE_UNITS | 27 |  | all |
| VERSION | 27 |  | all |
| SCISSOR_BOX | 27 |  | all |
| VIEWPORT | 27 |  | all |
| UNMASKED_RENDERER_WEBGL | 27 |  | all |
| MAX_TEXTURE_MAX_ANISOTROPY_EXT | 27 |  | all |
| UNPACK_ROW_LENGTH | 18 |  | 18 |
| UNPACK_IMAGE_HEIGHT | 18 |  | 18 |
| UNPACK_SKIP_PIXELS | 18 |  | 18 |
| UNPACK_SKIP_ROWS | 18 |  | 18 |
| UNPACK_SKIP_IMAGES | 18 |  | 18 |

## Values of getProgramParameter

| | all | picture | views |
| --- | ---: | ---: | --- |
| COMPLETION_STATUS_KHR | 13,222 |  | all |
| LINK_STATUS | 2,138 |  | all |
| ACTIVE_UNIFORMS | 2,138 |  | all |
| ACTIVE_ATTRIBUTES | 2,138 |  | all |

## Vertex attributes of one draw

| | all | picture | views |
| --- | ---: | ---: | --- |
|  1 | 491,534 | 31 | all |
|  2 | 292,589 | 24 | all |
|  3 | 969,686 | 93 | all |
|  4 | 732,666 | 56 | all |
|  5 | 124,763 | 11 | all |
|  6 | 212,517 | 19 | all |
|  7 | 55,246 | 11 | 23 |
|  8 | 86,035 | 4 | 24 |
|  9 | 114,174 | 8 | 23 |
| 10 | 94,544 | 5 | 26 |
| 11 | 140,935 | 7 | all |
| 12 | 22,101 | 2 | 9 |
| 13 | 10,972 | 2 | 12 |
| 14 | 95,456 | 6 | all |

## Vertex buffers of one draw

| | all | picture | views |
| --- | ---: | ---: | --- |
|  1 | 621,399 | 38 | all |
|  2 | 348,311 | 23 | all |
|  3 | 1,549,170 | 137 | all |
|  4 | 384,622 | 31 | all |
|  5 | 115,702 | 8 | 25 |
|  6 | 153,137 | 9 | all |
|  7 | 89,903 | 5 | 26 |
|  8 | 52,445 | 4 | 25 |
|  9 | 22,101 | 2 | 9 |
| 10 | 10,972 | 2 | 12 |
| 11 | 95,456 | 6 | all |

## Viewport at a draw

| | all | picture | views |
| --- | ---: | ---: | --- |
| part of the target | 2,149,430 | 195 | all |
| whole target | 1,293,788 | 144 | all |

## Words in the shaders (different texts)

| | all | picture | views |
| --- | ---: | ---: | --- |
| texture2D | 4,244 |  | all |
| texture | 4,244 |  | all |
| precision | 4,244 |  | all |
| highp | 4,244 |  | all |
| int | 4,244 |  | all |
| sampler2D | 4,244 |  | all |
| samplerCube | 4,244 |  | all |
| sampler3D | 4,244 |  | all |
| sampler2DArray | 4,244 |  | all |
| sampler2DShadow | 4,244 |  | all |
| samplerCubeShadow | 4,244 |  | all |
| sampler2DArrayShadow | 4,244 |  | all |
| isampler2D | 4,244 |  | all |
| isampler3D | 4,244 |  | all |
| isamplerCube | 4,244 |  | all |
| isampler2DArray | 4,244 |  | all |
| usampler2D | 4,244 |  | all |
| usampler3D | 4,244 |  | all |
| usamplerCube | 4,244 |  | all |
| usampler2DArray | 4,244 |  | all |
| const | 3,106 |  | all |
| textureLod | 2,822 |  | all |
| layout | 2,285 |  | all |
| gl_FragDepthEXT | 2,285 |  | all |
| gl_FragDepth | 2,285 |  | all |
| textureCube | 2,285 |  | all |
| texture2DProj | 2,285 |  | all |
| textureProj | 2,285 |  | all |
| texture2DLodEXT | 2,285 |  | all |
| texture2DProjLodEXT | 2,285 |  | all |
| textureProjLod | 2,285 |  | all |
| textureCubeLodEXT | 2,285 |  | all |
| texture2DGradEXT | 2,285 |  | all |
| textureGrad | 2,285 |  | all |
| texture2DProjGradEXT | 2,285 |  | all |
| textureProjGrad | 2,285 |  | all |
| textureCubeGradEXT | 2,285 |  | all |
| gl_FragColor | 2,261 |  | all |
| gl_Position | 1,959 |  | all |
| flat | 1,939 |  | all |
| fwidth | 1,650 |  | all |
| dFdx | 1,596 |  | all |
| dFdy | 1,596 |  | all |
| discard | 1,000 |  | all |
| ivec2 | 658 |  | all |
| struct | 570 |  | all |
| texelFetch | 554 |  | all |
| textureSize | 514 |  | all |
| gl_FragCoord | 492 |  | all |
| gl_FrontFacing | 426 |  | all |
| gl_DrawID | 203 |  | all |
| texelIndex | 203 |  | all |
| ivec3 | 203 |  | all |
| gl_InstanceID | 203 |  | all |
| gl_VertexID | 203 |  | all |
| texelSpecular | 89 |  | all |
| gl_PointSize | 87 |  | all |
| gl_PointCoord | 87 |  | all |
| packed | 27 |  | all |

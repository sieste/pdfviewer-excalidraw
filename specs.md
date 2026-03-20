- a pdf viewer in the browser, started from command line with pdfx filename.pdf
- only full page mode needed and arrow keys change to next/prev slide 
- target use is for beamer presentations
- there is a canvas overlayed over current page that the presenter can draw on
- annotations are not meant to be persistent and can be erased easily on the fly and disappear on slide change
- only boxes
- annotations are made with excalidraw 
- seamless user interaction, minimal button presses to switch between annotations tools
- need quick way to draw circles, boxes, and add text


review 1

nice start, now simplify:
remove all interaction elements except the toolbar
in the toolbar, only circle rectangle arrow eraser and text tools are available
the toolbar is semi transparent
the pdf rendering has too low resolution and looks grainy
when a drawing is created, hide the bounding box around the element. it will not need to be adjusted after drawing
make maximum sketchiness strokestyle solid stroke width medium and 100% opacity the default, 

review 2

nice, getting there. 
move the toolbar to the left with elements aligned vertically
on first draw the adjusting box is invisible as required. but when an existing element is moved the adjusting box becomes and remains visible. this is actually good, but it needs to be almost invisible, change color to gray and semi transparent. 
when escape is pressed, any visible adjusting boxes need to become invisible.
the scroll wheel pans the canvas, turn that off, the scroll wheel does nothing


review 3

make annotations persistent instead of deleting on slide change. add keyboard shortcut x to clear current slide and Shift-x to clear all annotations across the document.

review 4

remove spell checker in text tool
pressing R continues to changes current color mode and also toggles the color of the currently selected object(s)
when I change the browser window size all hidden elements reappear, fix this





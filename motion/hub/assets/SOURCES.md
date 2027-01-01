# Source of the hub films

One continuous screen recording of the live product, made on 2 January 2027 in the demo company "Raina Testing
Cosmetics" (rainatesting.zoveto.com, app v1.0.1803), which holds made-up data. Only pages were opened; nothing was
created or edited. The light to dark switch is the product's own Appearance control, and was set back to Day after.

- Recorded from the browser tab itself, 2940 px wide, 47 seconds. The clicks and the pointer were driven by a script.
- Edited: loading pauses cut, pace raised by up to 1.45 times in the close film, bottom strip the browser left
  unpainted cropped off. No screen was redrawn and no still image is used.
- Kept outside the repo because of its size: `Claude outputs/zoveto-hub/recording/zoveto-demo-recording.mp4`.
  To re-cut, first make it a steady 30 frames a second: `ffmpeg -i zoveto-demo-recording.mp4 -vf fps=30 -crf 10 recording.mp4`

Not used on purpose: any screen from a customer's workspace.

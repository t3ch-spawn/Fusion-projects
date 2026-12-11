import solarAssembly from './assets/solar-tracker/fusion-assembly.png'
import solarParts from './assets/solar-tracker/fusion-parts.png'
import solarSlicePreview from './assets/solar-tracker/component-slice-preview.png'
import solarArduino from './assets/solar-tracker/prototype-arduino.png'
import solarWiring from './assets/solar-tracker/prototype-wiring.png'
import raspberryPiAssembly from './assets/raspberry-pi-enclosure/fusion-assembly.png'
import raspberryPiParts from './assets/raspberry-pi-enclosure/fusion-parts.png'
import raspberryPiLidSlice from './assets/raspberry-pi-enclosure/upper-lid-slice-preview.png'
import raspberryPiPrintedComponents from './assets/raspberry-pi-enclosure/printed-components.png'
import raspberryPiVoiceAssistant from './assets/raspberry-pi-enclosure/assembled-voice-assistant.png'
import raspberryPiPrinting from './assets/raspberry-pi-enclosure/printing-vented-lid.png'
import smartTrashCanDesign from './assets/smart-trash-can/fusion-design.png'
import smartTrashCanAssembly from './assets/smart-trash-can/assembled-bin.png'
import smartTrashCanArduino from './assets/smart-trash-can/arduino-test-setup.png'
import archedBridgeDesign from './assets/arched-bridge/fusion-concept.png'
import esp32EnclosureDesign from './assets/esp32-enclosure/fusion-assembly.png'
import deskCableGuideDesign from './assets/desk-cable-guide/fusion-assembly.png'
import whiteboardAssembly from './assets/foldable-whiteboard/fusion-assembly.jpg'
import whiteboardPanel from './assets/foldable-whiteboard/wooden-panel.jpg'
import whiteboardHinge from './assets/foldable-whiteboard/hinge-detail.jpg'
import vBlockAssembly from './assets/v-block-clamp/fusion-assembly.png'
import vBlockSlicePreview from './assets/v-block-clamp/cura-slice-preview.jpg'
import vBlockRender from './assets/v-block-clamp/assembly-render.jpg'

export type ProjectImage = {
  label: string
  src?: string
  fit?: 'cover' | 'contain'
}

export type Project = {
  id: string
  title: string
  summary: string
  description: string
  cover: ProjectImage
  gallery: ProjectImage[]
}

const solarTrackerCover: ProjectImage = {
  label: 'Assembled solar tracker in Autodesk Fusion 360',
  src: solarAssembly,
  fit: 'contain',
}

const raspberryPiCover: ProjectImage = {
  label: 'Assembled Raspberry Pi enclosure and microphone housing in Autodesk Fusion 360',
  src: raspberryPiAssembly,
  fit: 'contain',
}

const smartTrashCanCover: ProjectImage = {
  label: 'Smart trash can with a swing lid in Autodesk Fusion 360',
  src: smartTrashCanDesign,
  fit: 'contain',
}

const archedBridgeCover: ProjectImage = {
  label: 'Arched bridge concept with a curved deck and underside ribs in Autodesk Fusion 360',
  src: archedBridgeDesign,
  fit: 'contain',
}

const esp32EnclosureCover: ProjectImage = {
  label: 'Assembled ESP32 enclosure with a vented lid and snap-tab openings in Fusion 360',
  src: esp32EnclosureDesign,
  fit: 'contain',
}

const deskCableGuideCover: ProjectImage = {
  label: 'Desk-edge clamp with one cable insert installed and two spare inserts in Fusion 360',
  src: deskCableGuideDesign,
  fit: 'contain',
}

const foldableWhiteboardCover: ProjectImage = {
  label: 'Unfolded whiteboard concept with four hinged wooden panels in Fusion 360',
  src: whiteboardAssembly,
  fit: 'contain',
}

const vBlockClampCover: ProjectImage = {
  label: 'Rendered V-block clamp assembly with the cylindrical workpiece in place',
  src: vBlockRender,
  fit: 'contain',
}

export const projects: Project[] = [
  {
    id: 'solar-tracker',
    title: 'Solar Tracker',
    summary: 'A dual-axis solar tracker modeled in Fusion 360 and prototyped with 3D-printed parts and Arduino-controlled servos.',
    description:
      'This dual-axis solar tracker uses a rotating base to turn the panel side to side and a pivoting bracket to tilt it up and down. The Fusion 360 assembly models those motions with independent revolute joints. A separate parts layout shows the six main components, including the turntable, controller housing, removable end plate, and panel bracket. The UltiMaker Cura slicing preview shows the print layers and support structures for one component. In the 3D-printed prototype, jumper wires link the Arduino to an internal breadboard and to the servo motors that move the two axes.',
    cover: solarTrackerCover,
    gallery: [
      solarTrackerCover,
      { label: 'Six separate solar tracker components in Autodesk Fusion 360', src: solarParts, fit: 'contain' },
      { label: 'UltiMaker Cura slicing preview showing print layers and supports for a component', src: solarSlicePreview, fit: 'contain' },
      { label: '3D-printed solar tracker prototype with Arduino and jumper wires', src: solarArduino, fit: 'contain' },
      { label: 'Close-up of the prototype’s pivot bracket and servo wiring', src: solarWiring, fit: 'contain' },
    ],
  },
  {
    id: 'raspberry-pi-enclosure',
    title: 'Raspberry Pi Enclosure',
    summary: 'A 3D-printed enclosure for a Raspberry Pi voice assistant, with a vented lid and a separate USB microphone housing.',
    description:
      'This enclosure houses the Raspberry Pi and USB microphone for a voice assistant project. It consists of a VESA mounting bracket, a lower tray that holds the board, a vented lid that leaves the ports accessible, and a freestanding microphone housing. The Fusion 360 views show how the enclosure stacks together and how the four parts look side by side. The UltiMaker Cura preview shows the print layers for the vented lid. The build photos show the lid being printed, the Raspberry Pi seated in its tray with the other parts laid out, and the finished enclosure with the microphone plugged in.',
    cover: raspberryPiCover,
    gallery: [
      raspberryPiCover,
      { label: 'Four enclosure components laid out in Autodesk Fusion 360', src: raspberryPiParts, fit: 'contain' },
      { label: 'UltiMaker Cura slicing preview of the vented upper enclosure', src: raspberryPiLidSlice, fit: 'contain' },
      { label: 'Printed parts laid out with the Raspberry Pi seated in its tray', src: raspberryPiPrintedComponents, fit: 'contain' },
      { label: 'Assembled voice assistant enclosure with a connected USB microphone', src: raspberryPiVoiceAssistant, fit: 'contain' },
      { label: 'Vented enclosure lid being 3D-printed', src: raspberryPiPrinting, fit: 'contain' },
    ],
  },
  {
    id: 'smart-trash-can',
    title: 'Smart Trash Can',
    summary: 'A touch-free bin with an ultrasonic sensor and an Arduino-controlled swing lid.',
    description:
      'This smart trash can uses a front-mounted ultrasonic sensor to detect when someone approaches. The Arduino reads the sensor and commands a servo motor to move the swing lid. The Fusion 360 model shows the tapered bin, hinged flap, and sensor placement. The prototype photo shows the assembled bin with the sensor below the lid. The bench setup shows the laptop, Arduino, breadboard, and wiring used to upload the control code and check that the servo moved the lid as intended.',
    cover: smartTrashCanCover,
    gallery: [
      smartTrashCanCover,
      { label: 'Assembled bin with a blue swing lid and front-mounted ultrasonic sensor', src: smartTrashCanAssembly, fit: 'contain' },
      { label: 'Laptop, Arduino, and breadboard wired for code upload and servo testing', src: smartTrashCanArduino, fit: 'contain' },
    ],
  },
  {
    id: 'v-block-clamp',
    title: 'V-Block Clamp Assembly',
    summary: 'A mechanical assembly modeled in Fusion 360 from a printed orthographic drawing and sliced in UltiMaker Cura.',
    description:
      'I used a printed orthographic drawing to model the individual parts and assemble them in Fusion 360. The V-grooved base cradles a flanged cylindrical workpiece with a hole through its center. A U-shaped clamp fits over the workpiece, and a clamping screw presses it into the groove. I rendered the completed assembly and sliced the model in UltiMaker Cura to preview its print layers and support structures.',
    cover: vBlockClampCover,
    gallery: [
      { label: 'Fusion 360 assembly showing the V-block, U-shaped clamp, clamping screw, and cylindrical workpiece', src: vBlockAssembly, fit: 'contain' },
      { label: 'UltiMaker Cura layer preview showing the sliced assembly and support structures', src: vBlockSlicePreview, fit: 'contain' },
      vBlockClampCover,
    ],
  },
  {
    id: 'arched-bridge',
    title: 'Arched Bridge',
    summary: 'A Fusion 360 bridge concept developed as part of a team project on structural integrity testing.',
    description:
      'I worked with a team on a structural integrity testing project. Our arched bridge concept in Autodesk Fusion 360 features a curved deck, a series of ribs beneath it, and upright posts at both ends.',
    cover: archedBridgeCover,
    gallery: [archedBridgeCover],
  },
  {
    id: 'esp32-enclosure',
    title: 'ESP32 Snap-Fit Enclosure',
    summary: 'A compact case designed for 3D printing, with a screw-free lid and USB access for ESP32 prototypes.',
    description:
      'I designed this enclosure to give ESP32 prototypes a compact home that’s easy to open and reprogram. It’s suited to small indoor builds like wireless sensor nodes and home automation prototypes. The 70 × 42 mm case uses four flexible tabs to secure the vented lid without screws. Inside, four standoffs support the board, and a USB opening lets you power it or update its firmware with the lid closed.',
    cover: esp32EnclosureCover,
    gallery: [esp32EnclosureCover],
  },
  {
    id: 'desk-cable-guide',
    title: 'Adjustable Desk Cable Guide',
    summary: 'A clamp-on guide with interchangeable inserts that keep charging and peripheral cables within reach.',
    description:
      'I designed this guide to keep charging and peripheral cables from dropping behind the desk when unplugged. The clamp uses a screw and a pressure pad to grip desk edges 8–26 mm thick without drilling. A T-slot takes interchangeable inserts for 3, 5, and 7 mm cables. Each insert has an open-top groove, so you can drop a cable into place without threading its connector through the guide.',
    cover: deskCableGuideCover,
    gallery: [deskCableGuideCover],
  },
  {
    id: 'foldable-whiteboard',
    title: 'Foldable Whiteboard',
    summary: 'A portable whiteboard concept that folds for carrying between classrooms.',
    description:
      'I modeled this foldable whiteboard concept in Fusion 360 for educators who need to carry a writing surface from one classroom to the next. Four wooden panels are connected by hinges so the board can open into a larger writing surface for lessons and fold into a smaller footprint for transport. The detail views show the mounting holes on an individual panel and the hinge that connects adjacent panels. The design remains at the concept stage, and its practicality for everyday classroom use has yet to be fully evaluated.',
    cover: foldableWhiteboardCover,
    gallery: [
      foldableWhiteboardCover,
      { label: 'Individual wooden whiteboard panel with hinge mounting holes', src: whiteboardPanel, fit: 'contain' },
      { label: 'Close-up of the hinge used to join adjacent whiteboard panels', src: whiteboardHinge, fit: 'contain' },
    ],
  },
]

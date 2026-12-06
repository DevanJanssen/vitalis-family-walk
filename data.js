// Content for the prototype. Every claim here should be checked by Vitalis staff
// before testing (see "Staff content audit" in The Roommate research).

window.NEEDS = [
  { id: 'forget', label: 'Forgetting things', icon: 'clock' },
  { id: 'meds',   label: 'Medication & eyes', icon: 'pill' },
  { id: 'dress',  label: 'Getting dressed',   icon: 'sock' },
  { id: 'safe',   label: 'Feeling safe',      icon: 'shield' },
  { id: 'lonely', label: 'Feeling lonely',    icon: 'heart' },
  { id: 'night',  label: 'At night',          icon: 'moon' },
];

window.SCENES = [
  {
    id: 'morning', time: '08:00', title: 'Getting up', room: 'Bedroom',
    caption: 'Ten past eight. She wants to get dressed on her own, but the compression stockings take forever.',
    sky: ['#ffd9a8', '#fff1d6'], tint: 'rgba(255,200,120,.10)',
  },
  {
    id: 'bathroom', time: '08:30', title: 'Freshening up', room: 'Bathroom',
    caption: 'Her eye drops often land on her cheek instead of in her eye.',
    sky: ['#ffe7bf', '#fff7e6'], tint: 'rgba(255,230,180,.06)',
  },
  {
    id: 'kitchen', time: '09:00', title: 'Breakfast & medicine', room: 'Kitchen',
    caption: 'Breakfast goes fine. Remembering which pills, and which day it is, is harder.',
    sky: ['#bfe7ff', '#eaf7ff'], tint: 'rgba(255,255,255,0)',
  },
  {
    id: 'living', time: '11:00', title: 'The middle of the day', room: 'Living room',
    caption: 'The days look alike. When is lunch? Did anyone call this week?',
    sky: ['#a9ddf7', '#e3f5ff'], tint: 'rgba(255,255,255,0)',
  },
  {
    id: 'door', time: '15:00', title: 'Going outside', room: 'Front door',
    caption: 'She still loves her afternoon walk. You would like to know she gets home safely.',
    sky: ['#9fd6f2', '#fff0cf'], tint: 'rgba(255,220,160,.06)',
  },
  {
    id: 'night', time: '23:00', title: 'At night', room: 'Bedroom',
    caption: 'At night she gets up to go to the bathroom. The hallway is dark.',
    sky: ['#1c2742', '#34466b'], tint: 'rgba(20,30,70,.28)',
  },
];

// status: 'vitalis' = named as used at Vitalis in our research.
//         'ask'     = common aid (Vilans Hulpmiddelenwijzer), still to confirm with Vitalis.
window.AIDS = [
  {
    id: 'helpsoq', name: 'Helpsoq', scene: 'morning', x: 33, y: 71,
    theme: 'Dressing & personal care', needs: ['dress'], status: 'vitalis', icon: 'helpsoq',
    short: 'Puts on compression stockings without hard pulling.',
    what: 'An electric aid that holds the stocking open, so the foot slides in easily. She can use it herself, or a carer can use it with her.',
    steps: [
      'She sits on the edge of the bed and places the stocking on the Helpsoq.',
      'The aid gently stretches the stocking open.',
      'She slides her foot in and the stocking goes up without pulling.',
    ],
    goodIf: ['She wears compression stockings every day', 'Bending and pulling are hard for her', 'She would rather not wait for help in the morning'],
    herself: 'Getting dressed at her own time and pace.',
  },
  {
    id: 'eyedrop', name: 'Eye-drop aid', scene: 'bathroom', x: 63, y: 54,
    theme: 'Medication & eyes', needs: ['meds'], status: 'vitalis', icon: 'eyedrop',
    short: 'Helps her put in her own eye drops.',
    what: 'A small holder that clicks onto the eye-drop bottle. It rests on the face and keeps the bottle above the eye, so the drop lands where it should.',
    steps: [
      'She clicks the holder onto her eye-drop bottle.',
      'She rests it below her eye and looks up.',
      'One gentle squeeze, and the drop lands in the eye.',
    ],
    goodIf: ['She uses eye drops', 'Her hands shake or have less strength', 'She would like to do it without help'],
    herself: 'Her own eye care, at the moment that suits her.',
  },
  {
    id: 'medido', name: 'Medido', scene: 'kitchen', x: 58, y: 57,
    theme: 'Medication & eyes', needs: ['meds', 'forget'], status: 'vitalis', icon: 'medido',
    short: 'Gives the right medication at the right time.',
    what: 'A medication dispenser that beeps and releases the right pouch at the right time. If a dose is not taken, it can let a carer know.',
    steps: [
      'The pharmacy fills the Medido with a roll of pouches.',
      'At the set time it beeps and a light flashes.',
      'She presses the button and takes out her pouch.',
    ],
    goodIf: ['She takes medication at set times', 'She sometimes forgets a dose', 'She wants to keep doing this herself'],
    herself: 'Taking her own medication, without someone handing it to her.',
  },
  {
    id: 'dayclock', name: 'Day clock', scene: 'kitchen', x: 51.9, y: 30,
    theme: 'Daily routine', needs: ['forget'], status: 'ask', icon: 'dayclock',
    short: 'Shows the day and part of the day in plain words.',
    what: 'A clock with a large screen that says, for example, "Tuesday morning". Family can add short messages, like "Anna visits at 3".',
    steps: [
      'The clock hangs where she looks every day.',
      'It shows the day and part of the day in big letters.',
      'She knows what day it is without having to ask.',
    ],
    goodIf: ['She often asks what day it is', 'She mixes up morning and evening', 'She likes to plan her own day'],
    herself: 'Knowing what day it is, and planning around it.',
  },
  {
    id: 'tessa', name: 'Tessa', scene: 'living', x: 31, y: 58,
    theme: 'Daily routine', needs: ['forget', 'lonely'], status: 'vitalis', icon: 'tessa',
    short: 'A small talking robot that gives reminders out loud.',
    what: 'Tessa looks like a little plant pot with a face. She says reminders out loud: "Time for a glass of water", "Lunch is in half an hour", "Your daughter calls at three."',
    steps: [
      'You or the care team set reminders in an app.',
      'At the right moment, Tessa says it out loud.',
      'She hears it, and does it herself.',
    ],
    goodIf: ['She forgets meals, drinks or appointments', 'She lives alone or is alone a lot', 'Spoken reminders work better for her than notes'],
    herself: 'Following her own day, with a friendly nudge.',
  },
  {
    id: 'videoscreen', name: 'One-touch video screen', scene: 'living', x: 74, y: 48,
    theme: 'Connection', needs: ['lonely'], status: 'ask', icon: 'video',
    short: 'A video call with family, with one touch.',
    what: 'A screen without menus. She taps your photo and the call starts. You can also call her, and she only has to tap once to answer.',
    steps: [
      'The screen stands in her living room, always on.',
      'She taps the photo of the person she wants to see.',
      'The video call starts. No passwords, no menus.',
    ],
    goodIf: ['Phones and tablets are confusing for her', 'Family lives far away', 'She enjoys seeing faces, not only hearing voices'],
    herself: 'Calling her family whenever she wants to.',
  },
  {
    id: 'robotpet', name: 'Robot cat', scene: 'living', x: 52, y: 66,
    theme: 'Calm & connection', needs: ['lonely', 'night'], status: 'ask', icon: 'pet',
    short: 'A soft robot pet that purrs and responds to touch.',
    what: 'A cuddly robot cat that purrs, moves its head and meows when stroked. For some people it brings calm and something to care for.',
    steps: [
      'The cat lies on her lap or on the sofa.',
      'When she strokes it, it purrs and turns its head.',
      'Many people find it calming, especially in restless moments.',
    ],
    goodIf: ['She used to have pets', 'She is restless or alone a lot', 'She enjoys touch and something to look after'],
    herself: 'Something to care for, at her own choice.',
  },
  {
    id: 'gps', name: 'GPS tracker', scene: 'door', x: 22, y: 50,
    theme: 'Feeling safe', needs: ['safe'], status: 'ask', icon: 'gps',
    short: 'She keeps walking outside, you can see she is safe.',
    what: 'A small tracker in a coat pocket, key ring or watch. Only if she agrees, family can see where she is when she might be lost.',
    steps: [
      'She carries the tracker in her coat or on her keys.',
      'She goes for her walk, like always.',
      'If she is late or lost, you can see where she is.',
    ],
    goodIf: ['She enjoys walking alone', 'She has lost her way before', 'She agrees that family may see her location'],
    herself: 'Going outside alone, for longer.',
  },
  {
    id: 'alarm', name: 'Personal alarm', scene: 'door', x: 47, y: 47,
    theme: 'Feeling safe', needs: ['safe', 'night'], status: 'ask', icon: 'alarm',
    short: 'One press on the button calls for help.',
    what: 'A button worn as a pendant or on the wrist. One press connects her to a care worker or a family member who can talk to her and send help.',
    steps: [
      'She wears the button around her neck or wrist.',
      'If something happens, she presses it once.',
      'Someone answers right away and sends help if needed.',
    ],
    goodIf: ['She lives alone', 'She is afraid of falling', 'She wants to feel safe without being watched'],
    herself: 'Living on her own, with help one press away.',
  },
  {
    id: 'smartlock', name: 'Smart lock', scene: 'door', x: 79, y: 52,
    theme: 'Feeling safe', needs: ['safe'], status: 'ask', icon: 'lock',
    short: 'Carers can let themselves in, she does not have to get up.',
    what: 'A digital lock on the front door. Carers open it with their phone, and every opening is recorded. She keeps her own key.',
    steps: [
      'The lock is fitted on her own front door.',
      'An expected carer opens it with a phone.',
      'She does not have to rush to the door.',
    ],
    goodIf: ['Carers visit her at home', 'Walking to the door is hard or slow', 'She worries about who has a key'],
    herself: 'Staying in her chair until the carer is inside.',
  },
  {
    id: 'nightlight', name: 'Motion night light', scene: 'night', x: 63, y: 84,
    theme: 'Calm & safe at night', needs: ['night', 'safe'], status: 'ask', icon: 'light',
    short: 'A soft light that turns on when she gets out of bed.',
    what: 'Small sensor lights along the floor. When she gets up at night, they softly light the way to the bathroom, and switch off again after.',
    steps: [
      'The lights sit low along the bed and the hallway.',
      'She puts her feet on the floor and the light turns on.',
      'She sees where she walks, without bright lamps.',
    ],
    goodIf: ['She gets up at night', 'She is unsteady in the dark', 'Bright lights keep her awake'],
    herself: 'Getting up at night on her own, safely.',
  },
];

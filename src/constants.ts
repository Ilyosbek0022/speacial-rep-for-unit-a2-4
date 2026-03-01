import { Section } from './types';

export const TEST_DATA: Section[] = [
  {
    id: 'grammar-1',
    title: 'Grammar',
    instruction: '1 Complete the sentences with the words in the box.',
    options: ['a', 'a lot of', 'an', 'are', 'aren’t', 'any', 'isn’t', 'some'],
    questions: [
      { id: 'g1-1', type: 'fill', instruction: '', text: '1 There are [blank] good shops where I live.', correctAnswers: ['some'], isExample: true },
      { id: 'g1-2', type: 'fill', instruction: '', text: '2 There’s [blank] post office in the centre of the town.', correctAnswers: ['a'] },
      { id: 'g1-3', type: 'fill', instruction: '', text: '3 I go to the theatre in the city. There [blank] one in my town.', correctAnswers: ['isn’t', 'is not'] },
      { id: 'g1-4', type: 'fill', instruction: '', text: '4 There [blank] two cinemas near here.', correctAnswers: ['are'] },
      { id: 'g1-5', type: 'fill', instruction: '', text: '5 There’s [blank] office near the train station.', correctAnswers: ['an'] },
      { id: 'g1-6', type: 'fill', instruction: '', text: '6 There aren’t [blank] big supermarkets here.', correctAnswers: ['any'] },
      { id: 'g1-7', type: 'fill', instruction: '', text: '7 There are [blank] restaurants in the centre.', correctAnswers: ['a lot of'] },
      { id: 'g1-8', type: 'fill', instruction: '', text: '8 There [blank] any parks near my house.', correctAnswers: ['aren’t', 'are not'] },
    ]
  },
  {
    id: 'grammar-2',
    title: 'Grammar',
    instruction: '2 Tick (✓) the correct answers, a or b.',
    questions: [
      { id: 'g2-1', type: 'choice', instruction: '1 Laura studies in [blank] morning.', options: ['the', 'a'], correctAnswers: ['the'], isExample: true },
      { id: 'g2-2', type: 'choice', instruction: '2 There’s a fridge and a table in the kitchen. [blank] fridge is new.', options: ['The', 'A'], correctAnswers: ['The'] },
      { id: 'g2-3', type: 'choice', instruction: '3 There are new [blank] in the bedroom.', options: ['the curtains', 'curtains'], correctAnswers: ['curtains'] },
      { id: 'g2-4', type: 'choice', instruction: '4 That’s [blank] interesting book.', options: ['a', 'an'], correctAnswers: ['an'] },
      { id: 'g2-5', type: 'choice', instruction: '5 Sophie plays video games all [blank].', options: ['the time', 'time'], correctAnswers: ['the time'] },
      { id: 'g2-6', type: 'choice', instruction: '6 There’s [blank] shower in the bathroom.', options: ['the', 'a'], correctAnswers: ['a'] },
      { id: 'g2-7', type: 'choice', instruction: '7 My car is in [blank].', options: ['garage', 'the garage'], correctAnswers: ['the garage'] },
    ]
  },
  {
    id: 'grammar-3',
    title: 'Grammar',
    instruction: '3 Tick (✓) the correct sentences.',
    questions: [
      { id: 'g3-1', type: 'choice', instruction: '1 You need to take warm clothes.', options: ['✓', 'X'], correctAnswers: ['✓'], isExample: true },
      { id: 'g3-2', type: 'choice', instruction: '2 Lucy needs to some water.', options: ['✓', 'X'], correctAnswers: ['X'] },
      { id: 'g3-3', type: 'choice', instruction: '3 I need to buy a new mobile phone.', options: ['✓', 'X'], correctAnswers: ['✓'] },
      { id: 'g3-4', type: 'choice', instruction: '4 Sam need some blankets. It’s cold.', options: ['✓', 'X'], correctAnswers: ['X'] },
      { id: 'g3-5', type: 'choice', instruction: '5 My brother needs a big backpack.', options: ['✓', 'X'], correctAnswers: ['✓'] },
      { id: 'g3-6', type: 'choice', instruction: '6 Children need to do a lot of exercise.', options: ['✓', 'X'], correctAnswers: ['✓'] },
      { id: 'g3-7', type: 'choice', instruction: '7 Tomi needs to work at the weekend.', options: ['✓', 'X'], correctAnswers: ['✓'] },
      { id: 'g3-8', type: 'choice', instruction: '8 They need some bread for dinner.', options: ['✓', 'X'], correctAnswers: ['✓'] },
      { id: 'g3-9', type: 'choice', instruction: '9 Lina needs study for her exams.', options: ['✓', 'X'], correctAnswers: ['X'] },
      { id: 'g3-10', type: 'choice', instruction: '10 She doesn’t need new shoes.', options: ['✓', 'X'], correctAnswers: ['✓'] },
      { id: 'g3-11', type: 'choice', instruction: '11 We don’t need to buy a new car.', options: ['✓', 'X'], correctAnswers: ['✓'] },
    ]
  },
  {
    id: 'vocabulary-4',
    title: 'Vocabulary',
    instruction: '4 Match definitions 1–8 with words a–h.',
    options: ['a stadium', 'b station', 'c office', 'd car park', 'e post office', 'f garage', 'g sports centre', 'h theatre'],
    questions: [
      { id: 'v4-1', type: 'choice', instruction: '1 a place to leave your car', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], correctAnswers: ['d'], isExample: true },
      { id: 'v4-2', type: 'choice', instruction: '2 a place to fix a car', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], correctAnswers: ['f'] },
      { id: 'v4-3', type: 'choice', instruction: '3 a place to watch plays', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], correctAnswers: ['h'] },
      { id: 'v4-4', type: 'choice', instruction: '4 a place to take a train', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], correctAnswers: ['b'] },
      { id: 'v4-5', type: 'choice', instruction: '5 a place to play tennis or swim', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], correctAnswers: ['g'] },
      { id: 'v4-6', type: 'choice', instruction: '6 a place to send letters', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], correctAnswers: ['e'] },
      { id: 'v4-7', type: 'choice', instruction: '7 a place to watch sports', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], correctAnswers: ['a'] },
      { id: 'v4-8', type: 'choice', instruction: '8 People work a lot on computers here.', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], correctAnswers: ['c'] },
    ]
  },
  {
    id: 'vocabulary-5',
    title: 'Vocabulary',
    instruction: '5 Complete the text with the words in the box. There is one extra word.',
    options: ['cupboards', 'curtains', 'garage', 'garden', 'sofa', 'upstairs', 'wardrobe'],
    questions: [
      { id: 'v5-1', type: 'fill', instruction: '', text: 'I like our house a lot. It’s big and there is a nice 1 [blank] with lots of flowers.', correctAnswers: ['garden'], isExample: true },
      { id: 'v5-2', type: 'fill', instruction: '', text: 'Downstairs there’s a kitchen with a fridge, a cooker and some 2 [blank].', correctAnswers: ['cupboards'] },
      { id: 'v5-3', type: 'fill', instruction: '', text: 'Outside, next to the house there’s a big 3 [blank] for two cars.', correctAnswers: ['garage'] },
      { id: 'v5-4', type: 'fill', instruction: '', text: 'Our house has three bedrooms 4 [blank].', correctAnswers: ['upstairs'] },
      { id: 'v5-5', type: 'fill', instruction: '', text: 'My bedroom has a bed and a 5 [blank] for my clothes.', correctAnswers: ['wardrobe'] },
      { id: 'v5-6', type: 'fill', instruction: '', text: 'There are some red 6 [blank] at the window.', correctAnswers: ['curtains'] },
      { id: 'v5-7', type: 'fill', instruction: '', text: '...and there’s also a small 7 [blank]. It’s very comfortable.', correctAnswers: ['sofa'] },
    ]
  },
  {
    id: 'vocabulary-6',
    title: 'Vocabulary',
    instruction: '6 Choose the correct alternatives.',
    questions: [
      { id: 'v6-1', type: 'choice', instruction: '1 Mike needs [blank] for the camera.', options: ['batteries', 'cans'], correctAnswers: ['batteries'], isExample: true },
      { id: 'v6-2', type: 'choice', instruction: '2 We wear [blank] in the winter.', options: ['gloves', 'blankets'], correctAnswers: ['gloves'] },
      { id: 'v6-3', type: 'choice', instruction: '3 It’s very hot today. I’ve got a [blank].', options: ['map', 'water bottle'], correctAnswers: ['water bottle'] },
      { id: 'v6-4', type: 'choice', instruction: '4 Ian has a large [blank] for his clothes.', options: ['backpack', 'mirror'], correctAnswers: ['backpack'] },
      { id: 'v6-5', type: 'choice', instruction: '5 You need to wear [blank] in the rain.', options: ['boots', 'sunglasses'], correctAnswers: ['boots'] },
      { id: 'v6-6', type: 'choice', instruction: '6 Sara has a [blank] of the area.', options: ['knife', 'map'], correctAnswers: ['map'] },
      { id: 'v6-7', type: 'choice', instruction: '7 Here are some [blank] for food.', options: ['bowls', 'batteries'], correctAnswers: ['bowls'] },
      { id: 'v6-8', type: 'choice', instruction: '8 I need a [blank] to cut the bread.', options: ['knife', 'hat'], correctAnswers: ['knife'] },
    ]
  },
  {
    id: 'function-7',
    title: 'Function',
    instruction: '7 Complete the questions with the words in the box. Then match questions 1–6 to answers a–f.',
    options: ['can', 'close', 'free', 'near', 'pay', 'where'],
    questions: [
      { id: 'f7-1', type: 'fill', instruction: '', text: '1 [blank] are the toilets?', correctAnswers: ['Where'], isExample: true },
      { id: 'f7-2', type: 'fill', instruction: '', text: '2 Where do I [blank]?', correctAnswers: ['pay'] },
      { id: 'f7-3', type: 'fill', instruction: '', text: '3 [blank] I take photos in the stadium?', correctAnswers: ['Can'] },
      { id: 'f7-4', type: 'fill', instruction: '', text: '4 Is there a post office [blank] here?', correctAnswers: ['near'] },
      { id: 'f7-5', type: 'fill', instruction: '', text: '5 What time does the gym [blank]?', correctAnswers: ['close'] },
      { id: 'f7-6', type: 'fill', instruction: '', text: '6 Is the cinema [blank] for children?', correctAnswers: ['free'] },
      { id: 'f7-match-1', type: 'choice', instruction: 'Match 1 (Where are the toilets?) to:\na No, you can’t.\nb Yes, if they’re under 5.\nc Yes. It’s next to the bus station.\nd They’re next to the exit.\ne At nine o’clock.\nf The ticket office is over there.', options: ['a', 'b', 'c', 'd', 'e', 'f'], correctAnswers: ['d'], isExample: true },
      { id: 'f7-match-2', type: 'choice', instruction: 'Match 2 (Where do I pay?)', options: ['a', 'b', 'c', 'd', 'e', 'f'], correctAnswers: ['f'] },
      { id: 'f7-match-3', type: 'choice', instruction: 'Match 3 (Can I take photos?)', options: ['a', 'b', 'c', 'd', 'e', 'f'], correctAnswers: ['a'] },
      { id: 'f7-match-4', type: 'choice', instruction: 'Match 4 (Is there a post office?)', options: ['a', 'b', 'c', 'd', 'e', 'f'], correctAnswers: ['c'] },
      { id: 'f7-match-5', type: 'choice', instruction: 'Match 5 (What time does the gym close?)', options: ['a', 'b', 'c', 'd', 'e', 'f'], correctAnswers: ['e'] },
      { id: 'f7-match-6', type: 'choice', instruction: 'Match 6 (Is the cinema free?)', options: ['a', 'b', 'c', 'd', 'e', 'f'], correctAnswers: ['b'] },
    ]
  }
];

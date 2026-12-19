# Question bank review sheet

The hackathon guide asks teams to check AI-generated study content for mistakes before users see it.
This sheet lists **every fact in the checked question bank** (`FACTS` in `src/data/questions.ts`):
**108 facts in 35 topics**. Quizzes and the assistant's question-bank answers are built from these.

How to use it: one of us reads each question, answer and explanation, and ticks the box when it is
correct. If one is wrong, write it down and fix it in `src/data/questions.ts` (then run `npm test`).

Not on this sheet: the multi-answer questions (`MULTI`) and the generated maths questions, which are
calculated by code and checked by the automated tests.

## Please check these first

- [ ] **shakespeare-2.** The question asks what *form* most sonnets are written in, but the answer
  “Iambic pentameter” is the *metre* (rhythm). A sonnet's form is 14 lines. Suggest rewording the
  question to “What metre are most of Shakespeare’s sonnets written in?”
- [ ] **writing-1.** “Claim, evidence, explanation, conclusion” is one reasonable structure, but it
  leaves out an introduction, and teachers may expect a different model. Check it matches what your
  class is taught.

These two were spotted by Claude Code (an AI tool) on a first read. Everything else looked correct
to it, but that is not a team check: please still read and tick every fact yourselves.

## cells (4)

- [ ] **cells-1.** Which part of the cell is often called the "control centre"?
  - **Answer:** Nucleus
  - **Why:** The nucleus contains DNA and controls most cell activities.
  - **True/false version:** “The nucleus contains the cell’s genetic material.” → True
  - **Short-answer version:** Which organelle contains DNA? → nucleus
- [ ] **cells-2.** What is the job of the cell membrane?
  - **Answer:** Control what enters and leaves the cell
  - **Why:** The membrane is a selectively permeable barrier around the cell.
- [ ] **cells-3.** Which cell part releases energy from food?
  - **Answer:** Mitochondria
  - **Why:** Mitochondria carry out aerobic respiration and release energy.
  - **Short-answer version:** Name the organelle where aerobic respiration happens. → mitochondria
- [ ] **cells-4.** Plant cells have a cell wall. What is its main function?
  - **Answer:** Support and protection
  - **Why:** The cellulose cell wall gives plant cells shape and strength.

## forces (4)

- [ ] **forces-1.** What is the unit of force?
  - **Answer:** Newton
  - **Why:** Force is measured in newtons (N).
  - **Short-answer version:** What unit is used to measure force? → newton
- [ ] **forces-2.** A car travels 120 m in 6 s. What is its average speed?
  - **Answer:** 20 m/s
  - **Why:** Speed = distance ÷ time = 120 ÷ 6 = 20 m/s.
- [ ] **forces-3.** Which force pulls objects towards the Earth?
  - **Answer:** Gravity
  - **Why:** Gravity is the attractive force between masses, such as Earth and an object.
  - **True/false version:** “Friction always speeds a moving object up.” → False
- [ ] **forces-4.** On Earth, weight is calculated using which equation?
  - **Answer:** weight = mass × gravitational field strength
  - **Why:** Weight (N) = mass (kg) × g (about 9.8 N/kg on Earth).

## ecosystems (3)

- [ ] **ecosystems-1.** What is a producer in a food chain?
  - **Answer:** An organism that makes its own food
  - **Why:** Producers, such as plants, make food by photosynthesis.
- [ ] **ecosystems-2.** Which process removes carbon dioxide from the atmosphere?
  - **Answer:** Photosynthesis
  - **Why:** Plants take in carbon dioxide during photosynthesis.
- [ ] **ecosystems-3.** What do decomposers do in an ecosystem?
  - **Answer:** Break down dead material and recycle nutrients
  - **Why:** Decomposers return nutrients to the soil for producers.

## matter (3)

- [ ] **matter-1.** Which state of matter has a fixed volume but takes the shape of its container?
  - **Answer:** Liquid
  - **Why:** Liquid particles are close together but can flow to fit a container.
- [ ] **matter-2.** What happens to particles when a substance is heated?
  - **Answer:** They move faster
  - **Why:** Heat transfers energy, so particles vibrate and move more quickly.
- [ ] **matter-3.** What is the change of state from gas to liquid called?
  - **Answer:** Condensation
  - **Why:** Condensation is when a gas cools and becomes a liquid.
  - **Short-answer version:** What is the process called when a gas becomes a liquid? → condensation

## energy (3)

- [ ] **energy-1.** Which energy store is used by food and fuel?
  - **Answer:** Chemical
  - **Why:** Food and fuel store chemical energy, released in reactions.
- [ ] **energy-2.** What does the law of conservation of energy say?
  - **Answer:** Energy cannot be created or destroyed, only transferred
  - **Why:** Energy is conserved; it can be transferred between stores.
- [ ] **energy-3.** A 60 W lamp runs for 10 s. How much energy does it transfer?
  - **Answer:** 600 J
  - **Why:** Energy = power × time = 60 W × 10 s = 600 J.

## grammar (4)

- [ ] **grammar-1.** Which sentence uses the apostrophe correctly?
  - **Answer:** The students' projects were displayed.
  - **Why:** The apostrophe after the plural noun shows possession by multiple students.
- [ ] **grammar-2.** What is the subject in the sentence: "The old library closed early"?
  - **Answer:** The old library
  - **Why:** The subject is the person or thing doing or being something in the sentence.
- [ ] **grammar-3.** Which word is an adverb?
  - **Answer:** Quickly
  - **Why:** Adverbs describe verbs, adjectives or other adverbs. "Quickly" tells us how.
  - **Short-answer version:** Which word class describes a verb? → adverb
- [ ] **grammar-4.** Choose the correct form: "She ___ to the library every Tuesday."
  - **Answer:** goes
  - **Why:** In the present simple, third-person singular verbs add -s or -es.

## reading (3)

- [ ] **reading-1.** A character who is described as "generous" most likely...
  - **Answer:** shares with others
  - **Why:** Generous means willing to give or share.
- [ ] **reading-2.** Which feature helps a reader find the main idea of a paragraph?
  - **Answer:** Topic sentence
  - **Why:** The topic sentence usually states the main point early in a paragraph.
- [ ] **reading-3.** "The wind whispered through the trees" is an example of...
  - **Answer:** personification
  - **Why:** Giving human qualities to the wind is personification.

## writing (3)

- [ ] **writing-1.** Which structure best fits a persuasive essay?
  - **Answer:** Claim, evidence, explanation, conclusion
  - **Why:** Persuasive writing builds an argument with evidence and reasoning.
- [ ] **writing-2.** What is the purpose of a topic sentence?
  - **Answer:** To introduce the paragraph’s main idea
  - **Why:** It tells the reader what the paragraph will focus on.
- [ ] **writing-3.** Which is the most precise verb?
  - **Answer:** sprinted
  - **Why:** Precise verbs give stronger, clearer imagery.

## poetry (3)

- [ ] **poetry-1.** What is a simile?
  - **Answer:** A comparison using "like" or "as"
  - **Why:** Similes compare two things using like or as.
- [ ] **poetry-2.** What is the rhyme scheme of lines ending in cat, log, hat, dog?
  - **Answer:** ABAB
  - **Why:** Cat/hat rhyme (A) and log/dog rhyme (B), alternating.
- [ ] **poetry-3.** What is enjambment?
  - **Answer:** A sentence running across a line break
  - **Why:** Enjambment continues a phrase or sentence past the end of a line.

## ancient (3)

- [ ] **ancient-1.** Which ancient civilisation built the pyramids at Giza?
  - **Answer:** Ancient Egypt
  - **Why:** The pyramids at Giza were built in ancient Egypt as royal tombs.
- [ ] **ancient-2.** The Rosetta Stone helped historians decode which writing system?
  - **Answer:** Egyptian hieroglyphs
  - **Why:** The stone carried the same message in three scripts and unlocked hieroglyphs.
- [ ] **ancient-3.** Which river was central to ancient Egyptian farming?
  - **Answer:** Nile
  - **Why:** Annual Nile floods left fertile silt for farming.

## medieval (3)

- [ ] **medieval-1.** What was a feudal manor mainly organised around?
  - **Answer:** Land and farming
  - **Why:** Feudal societies were built around control of land and agricultural labour.
- [ ] **medieval-2.** The Magna Carta limited the power of which English king?
  - **Answer:** King John
  - **Why:** The Magna Carta was sealed by King John in 1215.
- [ ] **medieval-3.** What role did guilds play in medieval towns?
  - **Answer:** They regulated crafts and trade
  - **Why:** Guilds set standards, trained apprentices and protected members.

## modern (3)

- [ ] **modern-1.** Which event is often seen as the trigger for World War I?
  - **Answer:** Assassination of Archduke Franz Ferdinand
  - **Why:** The 1914 assassination set off a chain of alliances and mobilisations.
- [ ] **modern-2.** What was a major consequence of the Industrial Revolution?
  - **Answer:** Rapid urbanisation
  - **Why:** Factories drew workers to cities, and urban populations grew quickly.
- [ ] **modern-3.** Which invention most helped spread printed ideas in the 1400s?
  - **Answer:** Printing press
  - **Why:** Johannes Gutenberg’s movable-type printing press made books cheaper and more available.

## rights (3)

- [ ] **rights-1.** What does "suffrage" mean?
  - **Answer:** The right to vote
  - **Why:** Suffrage is the right to vote in political elections.
- [ ] **rights-2.** The Universal Declaration of Human Rights was adopted in...
  - **Answer:** 1948
  - **Why:** The United Nations adopted the declaration in 1948 after World War II.
- [ ] **rights-3.** Which strategy did many civil rights campaigners use?
  - **Answer:** Non-violent protest
  - **Why:** Peaceful marches, boycotts and sit-ins were central to many civil-rights movements.

## capitals (3)

- [ ] **capitals-1.** What is the capital city of Japan?
  - **Answer:** Tokyo
  - **Why:** Tokyo has been Japan’s capital since 1868.
- [ ] **capitals-2.** What is the capital city of Brazil?
  - **Answer:** Brasília
  - **Why:** Brasília became Brazil’s capital in 1960, replacing Rio de Janeiro.
- [ ] **capitals-3.** What is the capital city of Nigeria?
  - **Answer:** Abuja
  - **Why:** Abuja became Nigeria’s capital in 1991.

## rivers (3)

- [ ] **rivers-1.** Which is the longest river in Africa?
  - **Answer:** Nile
  - **Why:** The Nile flows about 6,650 km through north-eastern Africa.
- [ ] **rivers-2.** Which river carries the most water by volume?
  - **Answer:** Amazon
  - **Why:** The Amazon has the largest discharge of any river.
- [ ] **rivers-3.** What is erosion?
  - **Answer:** The wearing away and movement of rock and soil
  - **Why:** Erosion transports material by water, wind or ice.

## climate (3)

- [ ] **climate-1.** What is the main cause of Earth’s seasons?
  - **Answer:** Earth’s axial tilt
  - **Why:** Tilted axis changes the angle and duration of sunlight through the year.
- [ ] **climate-2.** What is the difference between weather and climate?
  - **Answer:** Weather is short-term; climate is long-term
  - **Why:** Climate describes average patterns over decades; weather describes short-term conditions.
- [ ] **climate-3.** Which gas is the largest contributor to human-caused warming?
  - **Answer:** Carbon dioxide
  - **Why:** Burning fossil fuels releases carbon dioxide, a greenhouse gas.

## maps (3)

- [ ] **maps-1.** What do contour lines on a map show?
  - **Answer:** Elevation
  - **Why:** Contours join points of equal height above sea level.
- [ ] **maps-2.** What is a map scale used for?
  - **Answer:** Converting map distance to real distance
  - **Why:** Scale links a measured distance on the map to the real world.
- [ ] **maps-3.** Grid references on a map help you...
  - **Answer:** locate places precisely
  - **Why:** Grid lines and references pinpoint a location on a map.

## variables (3)

- [ ] **variables-1.** In programming, what is a variable?
  - **Answer:** A named store for a value
  - **Why:** A variable labels a place in memory so your program can use and change a value.
- [ ] **variables-2.** Which is a valid Python variable name?
  - **Answer:** student_score
  - **Why:** Names can use letters, digits and underscores, cannot start with a digit, and cannot be reserved words.
- [ ] **variables-3.** What does assigning `score = 10` do?
  - **Answer:** Stores 10 in score
  - **Why:** A single equals sign assigns the right-hand value to the variable on the left.
  - **True/false version:** “A variable can change value while a program runs.” → True

## loops (3)

- [ ] **loops-1.** Which loop is best when you know exactly how many times to repeat?
  - **Answer:** For loop
  - **Why:** A for loop repeats over a sequence or range, ideal for a known number of repeats.
- [ ] **loops-2.** How many times does `for i in range(3):` repeat?
  - **Answer:** 3
  - **Why:** range(3) produces 0, 1, 2 — three values.
- [ ] **loops-3.** What is an infinite loop?
  - **Answer:** A loop whose condition never becomes false
  - **Why:** Without a stopping condition, a while loop can repeat forever.

## algorithms (3)

- [ ] **algorithms-1.** What is an algorithm?
  - **Answer:** A step-by-step set of instructions
  - **Why:** Algorithms describe how to solve a problem in clear steps.
- [ ] **algorithms-2.** Which search works only on sorted data?
  - **Answer:** Binary search
  - **Why:** Binary search halves a sorted list repeatedly to find an item quickly.
- [ ] **algorithms-3.** What does debugging mean?
  - **Answer:** Finding and fixing errors
  - **Why:** A bug is an error; debugging tracks down and fixes it.

## networks (3)

- [ ] **networks-1.** What does the internet’s "DNS" do?
  - **Answer:** Translates domain names into IP addresses
  - **Why:** DNS acts like a phone book for websites.
- [ ] **networks-2.** What is a packet?
  - **Answer:** A small chunk of data sent across a network
  - **Why:** Data is broken into packets that travel independently and are reassembled.
- [ ] **networks-3.** Which protocol securely encrypts web traffic?
  - **Answer:** HTTPS
  - **Why:** HTTPS uses TLS encryption to protect data in transit.

## genetics (3)

- [ ] **genetics-1.** What is a gene?
  - **Answer:** A section of DNA that codes for a characteristic
  - **Why:** Genes are sections of DNA carrying instructions for proteins.
- [ ] **genetics-2.** What genotype does a recessive trait require to be expressed?
  - **Answer:** Two recessive alleles
  - **Why:** Recessive traits show when both copies are recessive, e.g. bb.
- [ ] **genetics-3.** What is the chance of a boy from a XX × XY cross?
  - **Answer:** 50%
  - **Why:** Offspring receive X or Y from the father with roughly equal probability.

## ecology (3)

- [ ] **ecology-1.** What is biodiversity?
  - **Answer:** The variety of living organisms in an area
  - **Why:** Biodiversity covers the variety of species, genes and ecosystems.
- [ ] **ecology-2.** What is a keystone species?
  - **Answer:** A species with a large effect on its ecosystem
  - **Why:** Losing a keystone species can reshape an entire ecosystem.
- [ ] **ecology-3.** Which process transfers carbon from living things to the atmosphere?
  - **Answer:** Respiration
  - **Why:** Respiration releases carbon dioxide as organisms release energy.

## humanbody (3)

- [ ] **humanbody-1.** Which organ pumps blood around the body?
  - **Answer:** Heart
  - **Why:** The heart is a muscular pump that drives blood through vessels.
- [ ] **humanbody-2.** Where does most nutrient absorption happen?
  - **Answer:** Small intestine
  - **Why:** Villi in the small intestine increase surface area for absorption.
- [ ] **humanbody-3.** What is the main job of red blood cells?
  - **Answer:** Carry oxygen
  - **Why:** Haemoglobin in red blood cells binds and transports oxygen.

## atoms (3)

- [ ] **atoms-1.** What is the atomic number of an element?
  - **Answer:** Number of protons
  - **Why:** Atomic number equals the number of protons in the nucleus.
- [ ] **atoms-2.** Which subatomic particle has a negative charge?
  - **Answer:** Electron
  - **Why:** Electrons are negative, protons positive and neutrons neutral.
- [ ] **atoms-3.** What is an isotope?
  - **Answer:** Same element with different neutron numbers
  - **Why:** Isotopes have the same protons but different neutrons.

## bonding (3)

- [ ] **bonding-1.** What kind of bond forms when electrons are transferred?
  - **Answer:** Ionic
  - **Why:** Metal atoms lose electrons and non-metals gain them, forming ions.
- [ ] **bonding-2.** In a covalent bond, atoms...
  - **Answer:** share electrons
  - **Why:** Covalent bonding shares electron pairs between non-metal atoms.
- [ ] **bonding-3.** Why do metals conduct electricity?
  - **Answer:** Their electrons are free to move
  - **Why:** Delocalised electrons carry charge through the metal lattice.

## reactions (3)

- [ ] **reactions-1.** What is a product in a chemical reaction?
  - **Answer:** A substance formed by the reaction
  - **Why:** Reactants are used up; products are formed.
- [ ] **reactions-2.** What does a catalyst do?
  - **Answer:** Speeds up a reaction without being used up
  - **Why:** Catalysts lower activation energy and are regenerated.
- [ ] **reactions-3.** Combustion of a hydrocarbon produces carbon dioxide and...
  - **Answer:** water
  - **Why:** Hydrocarbons burn with oxygen to form CO₂ and H₂O when complete.

## moles (3)

- [ ] **moles-1.** What is one mole of a substance?
  - **Answer:** 6.02 × 10²³ particles
  - **Why:** Avogadro’s constant is 6.02 × 10²³ particles per mole.
- [ ] **moles-2.** Moles = mass ÷ ...
  - **Answer:** molar mass
  - **Why:** n = m / M, where M is molar mass in g/mol.
- [ ] **moles-3.** What is the molar mass of water, H₂O?
  - **Answer:** 18 g/mol
  - **Why:** 2(1) + 16 = 18 g/mol.

## motion (3)

- [ ] **motion-1.** What is velocity?
  - **Answer:** Speed in a given direction
  - **Why:** Velocity is a vector: it includes both speed and direction.
- [ ] **motion-2.** What does a flat line on a distance–time graph show?
  - **Answer:** The object is stationary
  - **Why:** Distance does not change as time passes.
- [ ] **motion-3.** Acceleration is...
  - **Answer:** change in velocity ÷ time
  - **Why:** a = Δv / t, measured in m/s².

## electricity (3)

- [ ] **electricity-1.** What is electric current?
  - **Answer:** The rate of flow of charge
  - **Why:** Current (A) = charge (C) ÷ time (s).
- [ ] **electricity-2.** What is Ohm’s law?
  - **Answer:** V = I × R
  - **Why:** Voltage equals current multiplied by resistance.
- [ ] **electricity-3.** In a series circuit, what is true about current?
  - **Answer:** It is the same everywhere
  - **Why:** There is only one path, so the same current flows through each component.

## waves (3)

- [ ] **waves-1.** What is the frequency of a wave?
  - **Answer:** The number of waves passing a point each second
  - **Why:** Frequency is measured in hertz (Hz).
- [ ] **waves-2.** Which wave type can travel through a vacuum?
  - **Answer:** Electromagnetic
  - **Why:** Light waves do not need a medium; sound waves do.
- [ ] **waves-3.** Wave speed equals...
  - **Answer:** frequency × wavelength
  - **Why:** v = f × λ.

## vocabulary (3)

- [ ] **vocabulary-1.** What does "la biblioteca" mean in English?
  - **Answer:** the library
  - **Why:** Biblioteca = library. "Libro" is book.
- [ ] **vocabulary-2.** Choose the correct Spanish word for "always".
  - **Answer:** siempre
  - **Why:** Siempre = always; nunca = never; a veces = sometimes.
- [ ] **vocabulary-3.** What does "aprender" mean?
  - **Answer:** to learn
  - **Why:** Aprender means to learn. "Comer" is to eat.

## verbs (3)

- [ ] **verbs-1.** Which is the correct present-tense form: "Yo ___ español." (hablar)
  - **Answer:** hablo
  - **Why:** First-person singular -ar verbs end in -o.
- [ ] **verbs-2.** What is the preterite tense used for?
  - **Answer:** Completed past actions
  - **Why:** The preterite describes actions finished in the past.
- [ ] **verbs-3.** "Nosotros ___ estudiantes." Choose the correct form of ser.
  - **Answer:** somos
  - **Why:** The nosotros form of ser is somos.

## analysis (3)

- [ ] **analysis-1.** What is a thesis statement?
  - **Answer:** The central argument of an essay
  - **Why:** A thesis states the main claim the essay will support.
- [ ] **analysis-2.** What is dramatic irony?
  - **Answer:** When the audience knows something characters do not
  - **Why:** Dramatic irony builds tension from the audience’s extra knowledge.
- [ ] **analysis-3.** Which technique compares two unlike things without "like" or "as"?
  - **Answer:** Metaphor
  - **Why:** A metaphor states one thing is another, creating a direct comparison.

## shakespeare (3)

- [ ] **shakespeare-1.** Which play includes the character Lady Macbeth?
  - **Answer:** Macbeth
  - **Why:** Lady Macbeth is a central character in Macbeth.
- [ ] **shakespeare-2.** What form are most of Shakespeare’s sonnets written in?
  - **Answer:** Iambic pentameter
  - **Why:** A sonnet uses five iambic feet per line, ten syllables in a da-DUM rhythm.
- [ ] **shakespeare-3.** What does "soliloquy" mean?
  - **Answer:** A speech a character makes alone on stage
  - **Why:** Soliloquies reveal private thoughts to the audience.

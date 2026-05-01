import { db } from "@workspace/db";
import { topicsTable, quizTable } from "@workspace/db/schema";

const topics = [
  {
    slug: "cell",
    title: "The Cell",
    category: "Cell Biology",
    description: "The fundamental unit of all living organisms",
    fullContent: "Cells are the basic building blocks of all living things. The human body is composed of trillions of cells. They provide structure for the body, take in nutrients from food, convert those nutrients into energy, and carry out specialized functions.",
    imageUrl: "/placeholder.svg",
    keyFacts: [
      "The average human cell is 10–100 micrometers in diameter",
      "Mitochondria generate ~95% of cell energy as ATP",
      "The nucleus contains ~2 meters of DNA packed into each cell",
      "Red blood cells have no nucleus",
      "The human body contains ~37 trillion cells",
    ],
    diagramParts: [
      { id: "nucleus", label: "Nucleus", description: "Control center containing DNA", x: 50, y: 50, color: "#00d4ff" },
      { id: "mito", label: "Mitochondria", description: "Powerhouse producing ATP", x: 80, y: 30, color: "#ff6b35" },
      { id: "golgi", label: "Golgi Apparatus", description: "Processes and ships proteins", x: 70, y: 70, color: "#aa00ff" },
    ],
  },
  {
    slug: "dna",
    title: "DNA & Genetics",
    category: "Genetics",
    description: "The molecular blueprint of life encoded in base pairs",
    fullContent: "DNA, or deoxyribonucleic acid, is the hereditary material in humans and almost all other organisms. It is a double helix structure made of nucleotide base pairs: Adenine-Thymine and Guanine-Cytosine.",
    imageUrl: "/placeholder.svg",
    keyFacts: [
      "DNA stands for Deoxyribonucleic Acid",
      "Human DNA is ~3.2 billion base pairs long",
      "Humans share 99.9% of DNA with each other",
      "We share ~60% of our DNA with a banana",
      "DNA replication takes about 8 hours in human cells",
    ],
    diagramParts: [
      { id: "adenine", label: "Adenine", description: "Pairs with Thymine (A-T)", x: 30, y: 30, color: "#00d4ff" },
      { id: "guanine", label: "Guanine", description: "Pairs with Cytosine (G-C)", x: 70, y: 30, color: "#00ff88" },
      { id: "helix", label: "Double Helix", description: "Two antiparallel strands", x: 50, y: 70, color: "#ff0088" },
    ],
  },
  {
    slug: "body",
    title: "Human Body",
    category: "Physiology",
    description: "The intricate systems that keep us alive and functioning",
    fullContent: "The human body is an incredible machine composed of multiple organ systems that work together seamlessly. The circulatory, nervous, and respiratory systems are among the most vital for sustaining life.",
    imageUrl: "/placeholder.svg",
    keyFacts: [
      "The heart beats ~100,000 times per day",
      "The brain has ~86 billion neurons",
      "Adults breathe ~20,000 times per day",
      "Blood travels 60,000 miles of vessels",
      "The human body has 206 bones",
    ],
    diagramParts: [
      { id: "heart", label: "Heart", description: "Pumps blood through the circulatory system", x: 50, y: 40, color: "#ff0088" },
      { id: "brain", label: "Brain", description: "Command center of the nervous system", x: 50, y: 15, color: "#60a5fa" },
      { id: "lungs", label: "Lungs", description: "Facilitate gas exchange", x: 50, y: 55, color: "#22d3ee" },
    ],
  },
  {
    slug: "ecosystem",
    title: "Ecosystems",
    category: "Ecology",
    description: "The web of life connecting all organisms and their environment",
    fullContent: "An ecosystem is a geographic area where plants, animals, and other organisms, as well as weather and landscape, work together to form a bubble of life. Ecosystems contain biotic (living) and abiotic (nonliving) parts.",
    imageUrl: "/placeholder.svg",
    keyFacts: [
      "Earth has ~10 million species of living organisms",
      "Tropical rainforests cover 6% of Earth but hold 50% of species",
      "Phytoplankton produce 50% of Earth's oxygen",
      "A food chain transfers ~10% of energy at each level",
      "Coral reefs support 25% of all marine species",
    ],
    diagramParts: [
      { id: "producer", label: "Producers", description: "Plants that convert sunlight to energy", x: 50, y: 80, color: "#00ff88" },
      { id: "consumer", label: "Consumers", description: "Animals that eat producers or other animals", x: 50, y: 50, color: "#ffd400" },
      { id: "decomposer", label: "Decomposers", description: "Fungi and bacteria that recycle nutrients", x: 50, y: 20, color: "#aa00ff" },
    ],
  },
  {
    slug: "evolution",
    title: "Evolution",
    category: "Evolutionary Biology",
    description: "How species change over time through natural selection",
    fullContent: "Evolution is the process of change in all forms of life over generations. Charles Darwin proposed the theory of natural selection in 1859 — organisms with favorable heritable traits produce more offspring, gradually changing populations over time.",
    imageUrl: "/placeholder.svg",
    keyFacts: [
      "Life on Earth is ~3.8 billion years old",
      "Darwin published On the Origin of Species in 1859",
      "Natural selection favors traits that improve survival",
      "Humans share ~98.7% of DNA with chimpanzees",
      "The Cambrian explosion saw most animal phyla appear in ~20 million years",
    ],
    diagramParts: [
      { id: "selection", label: "Natural Selection", description: "Survival of the fittest traits", x: 50, y: 50, color: "#aa00ff" },
      { id: "mutation", label: "Mutation", description: "Random changes in DNA that drive variation", x: 30, y: 30, color: "#ff6b35" },
      { id: "adaptation", label: "Adaptation", description: "Traits that improve fitness over time", x: 70, y: 70, color: "#00ff88" },
    ],
  },
  {
    slug: "microbiology",
    title: "Microbiology",
    category: "Microbiology",
    description: "The world of microscopic life — bacteria, viruses, and fungi",
    fullContent: "Microbiology is the study of microorganisms — tiny organisms too small to see with the naked eye. These include bacteria, viruses, fungi, protozoa, and algae. Despite their size, microbes are the most abundant life forms on Earth.",
    imageUrl: "/placeholder.svg",
    keyFacts: [
      "There are ~10^31 viruses on Earth",
      "Your gut contains ~100 trillion bacterial cells",
      "Bacteria can divide every 20 minutes",
      "Most bacteria are harmless or beneficial",
      "Viruses are not considered truly 'alive'",
    ],
    diagramParts: [
      { id: "bacteria", label: "Bacteria", description: "Single-celled prokaryotes", x: 30, y: 50, color: "#ff6b35" },
      { id: "virus", label: "Virus", description: "Non-living infectious particle", x: 70, y: 30, color: "#ff0088" },
      { id: "fungi", label: "Fungi", description: "Eukaryotic organisms including molds and yeasts", x: 50, y: 70, color: "#aa00ff" },
    ],
  },
  {
    slug: "botany",
    title: "Botany",
    category: "Botany",
    description: "The science of plants — photosynthesis, growth, and reproduction",
    fullContent: "Botany is the branch of biology that deals with plant life. Plants are autotrophic organisms that use photosynthesis to convert sunlight, CO₂, and water into glucose and oxygen, forming the foundation of most food chains.",
    imageUrl: "/placeholder.svg",
    keyFacts: [
      "Plants produce ~50% of Earth's oxygen via photosynthesis",
      "The oldest living tree is ~5,000 years old",
      "Some plants can communicate through chemical signals",
      "There are ~390,000 known plant species",
      "The Venus flytrap can snap shut in 0.1 seconds",
    ],
    diagramParts: [
      { id: "leaf", label: "Leaf", description: "Primary site of photosynthesis", x: 50, y: 20, color: "#7fff00" },
      { id: "stem", label: "Stem", description: "Structural support and transport", x: 50, y: 50, color: "#00ff88" },
      { id: "root", label: "Root", description: "Water absorption and anchorage", x: 50, y: 80, color: "#ffd400" },
    ],
  },
];

const quizData: Record<string, { question: string; options: string[]; correctIndex: number; explanation: string }[]> = {
  cell: [
    { question: "What is the powerhouse of the cell?", options: ["Nucleus", "Mitochondria", "Golgi Apparatus", "Ribosome"], correctIndex: 1, explanation: "Mitochondria produce ATP through cellular respiration, earning the nickname 'powerhouse of the cell'." },
    { question: "Which organelle contains the cell's DNA?", options: ["Mitochondria", "Lysosome", "Nucleus", "Vacuole"], correctIndex: 2, explanation: "The nucleus is the control center of the cell and houses the cell's genetic material (DNA)." },
    { question: "How many cells does the human body contain?", options: ["37 million", "37 billion", "37 trillion", "37 quadrillion"], correctIndex: 2, explanation: "The human body contains approximately 37 trillion (3.7 × 10^13) cells." },
    { question: "Which cells lack a nucleus?", options: ["Muscle cells", "Red blood cells", "Nerve cells", "Skin cells"], correctIndex: 1, explanation: "Red blood cells (erythrocytes) have no nucleus, allowing them to carry more hemoglobin." },
    { question: "What process do cells use to divide?", options: ["Photosynthesis", "Fermentation", "Mitosis", "Osmosis"], correctIndex: 2, explanation: "Mitosis is the process by which somatic (body) cells divide to produce two identical daughter cells." },
  ],
  dna: [
    { question: "What does DNA stand for?", options: ["Deoxyribonucleic Acid", "Diribonucleic Acid", "Double Nucleic Atom", "Deoxyribose Nitrogen Acid"], correctIndex: 0, explanation: "DNA stands for Deoxyribonucleic Acid — it's named for the deoxyribose sugar in its backbone." },
    { question: "Which base pairs with Adenine in DNA?", options: ["Guanine", "Cytosine", "Thymine", "Uracil"], correctIndex: 2, explanation: "In DNA, Adenine (A) always pairs with Thymine (T), forming two hydrogen bonds." },
    { question: "How many base pairs does human DNA contain?", options: ["32 million", "320 million", "3.2 billion", "32 billion"], correctIndex: 2, explanation: "The human genome contains approximately 3.2 billion base pairs across 23 pairs of chromosomes." },
    { question: "What percentage of DNA do humans share with each other?", options: ["90%", "95%", "99%", "99.9%"], correctIndex: 3, explanation: "Humans share 99.9% of their DNA — the 0.1% difference accounts for individual variation." },
    { question: "What is a mutation?", options: ["Normal cell division", "A permanent change in the DNA sequence", "Protein synthesis", "RNA transcription"], correctIndex: 1, explanation: "A mutation is a permanent alteration in the DNA sequence that can affect gene function." },
  ],
  body: [
    { question: "How many times does the heart beat per day?", options: ["10,000", "50,000", "100,000", "1,000,000"], correctIndex: 2, explanation: "The average heart beats about 100,000 times per day, pumping ~5 liters of blood per minute." },
    { question: "How many neurons does the human brain contain?", options: ["86 million", "860 million", "86 billion", "860 billion"], correctIndex: 2, explanation: "The human brain contains approximately 86 billion neurons connected by trillions of synapses." },
    { question: "How many bones does the adult human body have?", options: ["106", "206", "306", "406"], correctIndex: 1, explanation: "Adults have 206 bones. Babies are born with ~270 bones that fuse during development." },
    { question: "What organ is the largest in the human body?", options: ["Liver", "Lungs", "Skin", "Intestines"], correctIndex: 2, explanation: "Skin is the body's largest organ, covering ~2 square meters and weighing ~4 kg in adults." },
    { question: "How many times do adults breathe per day on average?", options: ["2,000", "10,000", "20,000", "100,000"], correctIndex: 2, explanation: "Adults breathe approximately 20,000 times per day, or about 12–20 times per minute at rest." },
  ],
  ecosystem: [
    { question: "What percentage of Earth's surface is covered by tropical rainforests?", options: ["2%", "6%", "15%", "30%"], correctIndex: 1, explanation: "Rainforests cover only ~6% of Earth's surface but contain ~50% of its plant and animal species." },
    { question: "What percentage of energy is transferred between trophic levels?", options: ["1%", "5%", "10%", "50%"], correctIndex: 2, explanation: "The 10% rule states that only about 10% of energy is passed from one trophic level to the next." },
    { question: "What do producers do in an ecosystem?", options: ["Eat other organisms", "Decompose organic matter", "Convert sunlight to energy", "Filter water"], correctIndex: 2, explanation: "Producers (plants) use photosynthesis to convert solar energy into chemical energy (glucose)." },
    { question: "Which organisms produce approximately 50% of Earth's oxygen?", options: ["Trees", "Phytoplankton", "Grass", "Algae blooms"], correctIndex: 1, explanation: "Marine phytoplankton produce roughly half of Earth's oxygen through photosynthesis." },
    { question: "What is a biome?", options: ["A single organism", "A type of weather pattern", "A large geographic area with similar climate and organisms", "A food chain"], correctIndex: 2, explanation: "A biome is a large ecological area on Earth's surface with similar climate, flora, and fauna." },
  ],
  evolution: [
    { question: "When did Darwin publish On the Origin of Species?", options: ["1776", "1859", "1905", "1953"], correctIndex: 1, explanation: "Charles Darwin published On the Origin of Species on November 24, 1859." },
    { question: "How old is life on Earth?", options: ["540 million years", "1 billion years", "3.8 billion years", "4.6 billion years"], correctIndex: 2, explanation: "Life first appeared on Earth approximately 3.8 billion years ago, as single-celled organisms." },
    { question: "What percentage of DNA do humans share with chimpanzees?", options: ["85%", "90%", "95%", "98.7%"], correctIndex: 3, explanation: "Humans and chimpanzees share approximately 98.7% of their DNA, reflecting a common ancestor." },
    { question: "What drives evolutionary change according to Darwin?", options: ["Random mutations only", "Natural selection", "Lamarckian inheritance", "Genetic drift only"], correctIndex: 1, explanation: "Darwin proposed natural selection — organisms with advantageous traits survive and reproduce more." },
    { question: "What was the Cambrian explosion?", options: ["A volcanic event", "A mass extinction", "Rapid appearance of most animal phyla", "The rise of dinosaurs"], correctIndex: 2, explanation: "The Cambrian explosion (~541M ya) saw most major animal body plans appear within ~20 million years." },
  ],
  microbiology: [
    { question: "What type of cell is a bacterium?", options: ["Eukaryote", "Prokaryote", "Archaea", "Virus"], correctIndex: 1, explanation: "Bacteria are prokaryotes — single-celled organisms without a membrane-bound nucleus." },
    { question: "How quickly can bacteria divide?", options: ["Every 20 minutes", "Every 2 hours", "Every 24 hours", "Every week"], correctIndex: 0, explanation: "Under ideal conditions, bacteria such as E. coli can divide every 20 minutes through binary fission." },
    { question: "Are viruses considered alive?", options: ["Yes, always", "No, never", "Only when replicating", "Depends on the type"], correctIndex: 1, explanation: "Viruses are not considered truly alive because they cannot replicate independently; they need a host cell." },
    { question: "How many bacterial cells does the human gut contain?", options: ["1 billion", "1 trillion", "100 trillion", "1 quadrillion"], correctIndex: 2, explanation: "The human gut microbiome contains approximately 100 trillion bacterial cells from thousands of species." },
    { question: "Which of the following is a fungus?", options: ["E. coli", "HIV", "Yeast", "SARS-CoV-2"], correctIndex: 2, explanation: "Yeast (e.g., Saccharomyces cerevisiae) is a single-celled fungus used in baking and brewing." },
  ],
  botany: [
    { question: "What process do plants use to make food?", options: ["Respiration", "Fermentation", "Photosynthesis", "Digestion"], correctIndex: 2, explanation: "Photosynthesis converts CO₂ + H₂O + light energy into glucose and oxygen." },
    { question: "What gives plants their green color?", options: ["Carotene", "Chlorophyll", "Anthocyanin", "Xanthophyll"], correctIndex: 1, explanation: "Chlorophyll is the pigment in chloroplasts that absorbs light and gives plants their green color." },
    { question: "What percentage of Earth's oxygen do plants produce?", options: ["10%", "25%", "50%", "90%"], correctIndex: 2, explanation: "Plants (and phytoplankton) produce approximately 50% of Earth's oxygen through photosynthesis." },
    { question: "What is the function of the xylem?", options: ["Transports sugars downward", "Transports water and minerals upward", "Produces seeds", "Absorbs sunlight"], correctIndex: 1, explanation: "Xylem vessels transport water and dissolved minerals from roots upward through the plant." },
    { question: "Approximately how many known plant species exist?", options: ["39,000", "390,000", "3.9 million", "39 million"], correctIndex: 1, explanation: "Scientists have described approximately 390,000 plant species, with many more yet to be discovered." },
  ],
};

async function seed() {
  console.log("Seeding database...");

  await db.delete(quizTable);
  await db.delete(topicsTable);

  for (const topic of topics) {
    const [inserted] = await db.insert(topicsTable).values(topic).returning();
    console.log(`✓ Inserted topic: ${inserted.slug} (id: ${inserted.id})`);

    const questions = quizData[topic.slug];
    if (questions) {
      await db.insert(quizTable).values({
        topicId: inserted.id,
        questions: questions.map((q, i) => ({ id: `${topic.slug}-q${i}`, ...q })),
      });
      console.log(`  ✓ Inserted ${questions.length} quiz questions for ${topic.slug}`);
    }
  }

  console.log("✅ Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});

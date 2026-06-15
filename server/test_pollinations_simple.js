import axios from 'axios';

const testModels = async () => {
  const prompt = "A futuristic city at night with neon lights";
  const encoded = encodeURIComponent(prompt);

  const models = [
    'flux',
    'flux-realism',
    'flux-anime',
    'flux-3d',
    'turbo'
  ];

  for (const model of models) {
    const url = `https://image.pollinations.ai/prompt/${encoded}?model=${model}&width=512&height=512&seed=12345`;
    console.log(`Testing model: ${model}...`);
    try {
      const res = await axios.get(url, { responseType: 'arraybuffer' });
      console.log(`✅ ${model} Succeeded! Bytes:`, res.data.length);
    } catch (err) {
      console.error(`❌ ${model} Failed:`, err.message, err.response ? err.response.status : '');
    }
  }
};

testModels();

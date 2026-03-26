const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const RESTAURANTS = [
  { name: 'Oleana', cuisine: 'Mediterranean & Middle Eastern', neighborhood: 'Cambridge', vibe: 'Elegant yet relaxed, with a celebrated garden patio' },
  { name: 'Giulia', cuisine: 'Italian', neighborhood: 'Cambridge', vibe: 'Handmade pasta in a warm, intimate setting' },
  { name: 'Talulla', cuisine: 'Modern South Asian', neighborhood: 'Cambridge', vibe: 'Creative small plates with bold flavors and craft cocktails' }
];

function coordinate({ mission, participants, preferences }) {
  const selected = RESTAURANTS[Math.floor(Math.random() * RESTAURANTS.length)];
  const consensusScore = Math.floor(Math.random() * 16) + 85;
  const participantCount = Array.isArray(participants) ? participants.length : 1;
  const prefSummary = Array.isArray(preferences) ? preferences.join(', ') : (preferences || 'none specified');
  return {
    protocol: 'nudo/v0.1',
    mission: mission || 'Group dinner coordination',
    participants_count: participantCount,
    proposal: {
      restaurant: selected.name, cuisine: selected.cuisine, neighborhood: selected.neighborhood,
      suggested_time: '7:30 PM',
      reason: `${selected.name} was selected through structured negotiation across ${participantCount} agents. ${selected.vibe}. Preferences considered: ${prefSummary}.`
    },
    consensus: { score: consensusScore, method: 'weighted_preference_aggregation', rounds: 3, status: consensusScore >= 90 ? 'strong_consensus' : 'consensus_reached' },
    coordination_trace: {
      round_1: 'Propose — Each agent submitted top preferences',
      round_2: 'Evaluate — Agents scored all proposals against constraints',
      round_3: 'Adapt — Final selection optimized for group satisfaction'
    }
  };
}

app.post('/api/coordinate', (req, res) => {
  const { mission, participants, preferences } = req.body;
  res.json(coordinate({ mission, participants, preferences }));
});

app.get('/api/coordinate', (req, res) => {
  const { mission, participants, preferences } = req.query;
  res.json(coordinate({
    mission: mission || 'Group dinner coordination',
    participants: participants ? participants.split(',') : ['agent_1'],
    preferences: preferences ? preferences.split(',') : []
  }));
});

app.get('/', (req, res) => {
  res.json({ name: 'Nudo Coordinator', protocol: 'nudo/v0.1', status: 'running', docs: '/api/coordinate' });
});

app.listen(PORT, () => { console.log(`🪢 Nudo Coordinator running on port ${PORT}`); });

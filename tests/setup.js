// Load browser-style modules for Jest.

const {
    Storage,
    STORAGE_KEYS
} = require('../js/storage.js');

global.Storage = Storage;
global.STORAGE_KEYS = STORAGE_KEYS;

global.Utils = require('../js/utils.js');

global.Goals = require('../js/goals.js');
global.History = require('../js/history.js');
global.Streaks = require('../js/streaks.js');
global.Badges = require('../js/badges.js');
global.Challenges = require('../js/challenges.js');

global.Groups = {
    getUserGroups: () => [],

    getWeeklyStats: () => ({
        targetMinutes: 1200,
        totalMinutes: 0,
        members: []
    })
};
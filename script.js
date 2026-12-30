const DEFAULT_KINGDOM_SIZE = 10;
const DEFAULT_EXPANSION_COUNT = 2;
const DEFAULT_LANDSCAPE_COUNT = 2;
const RELEASE_YEARS = {
  adventures: 2015,
  alchemy: 2010,
  allies: 2022,
  'base-set': 2008,
  cornucopia: 2011,
  'dark-ages': 2012,
  empires: 2016,
  guilds: 2013,
  hinterlands: 2011,
  intrigue: 2009,
  menagerie: 2020,
  nocturne: 2017,
  plunder: 2022,
  promos: 2009,
  prosperity: 2010,
  renaissance: 2018,
  risingsun: 2024,
  seaside: 2009
};
const EXPANSION_COLORS = [
  '#62866a', '#8971a0', '#b18643', '#557b9d', '#a45f52', '#648e8b',
  '#92704e', '#777eaa', '#8a9a52', '#b16d83', '#4f8c70', '#bd8553'
];
const CARD_TYPE_FLAGS = [
  ['isAction', 'Action'],
  ['isTreasure', 'Treasure'],
  ['isVictory', 'Victory'],
  ['isAttack', 'Attack'],
  ['isDuration', 'Duration'],
  ['isReaction', 'Reaction'],
  ['isNight', 'Night'],
  ['isReserve', 'Reserve'],
  ['isLiaison', 'Liaison'],
  ['isFate', 'Fate'],
  ['isDoom', 'Doom'],
  ['isGathering', 'Gathering'],
  ['isTraveller', 'Traveller'],
  ['isCommand', 'Command'],
  ['isShadow', 'Shadow'],
  ['isOmen', 'Omen']
];
const SPECIAL_CARD_GUARANTEES = [
  { id: 'guarantee-card-drawer', label: 'Card drawer', matches: (card) => card.isDrawer },
  { id: 'guarantee-village-effect', label: 'Village (+2 Actions)', matches: (card) => card.isActionSupplier },
  { id: 'guarantee-buy-card', label: '+Buy card', matches: (card) => card.isBuySupplier },
  { id: 'guarantee-trashing-card', label: 'Trashing card', matches: (card) => card.isTrashing }
];
const LANDSCAPE_GROUPS = [
  ['events', 'Event'],
  ['ways', 'Way'],
  ['projects', 'Project'],
  ['landmarks', 'Landmark'],
  ['allies', 'Ally'],
  ['traits', 'Trait'],
  ['prophecies', 'Prophecy']
];
const LANDSCAPE_REQUIREMENTS = {
  Ally: 'isLiaison',
  Prophecy: 'isOmen'
};
const EXTRA_CARD_REQUIREMENTS = [
  {
    name: 'Curses',
    previewName: 'Curse',
    requiredBy: new Set([
      'Black Cat', 'Cultist', 'Embargo', 'Evil Eye', 'Familiar', 'Followers',
      'Mountebank', 'Pooka', 'Sea Hag', 'Swamp Hag', 'Torturer', 'Witch',
      "Witch's Hut", 'Young Witch'
    ])
  },
  {
    name: 'Ruins',
    requiredBy: new Set(['Cultist', 'Death Cart', 'Marauder'])
  },
  {
    name: 'Spoils',
    previewName: 'Spoils',
    requiredBy: new Set(['Bandit Camp', 'Marauder', 'Pillage'])
  },
  {
    name: 'Knights',
    requiredBy: new Set([
      'Dame Anna', 'Dame Josephine', 'Dame Molly', 'Dame Natalie', 'Dame Sylvia',
      'Sir Bailey', 'Sir Destry', 'Sir Martin', 'Sir Michael', 'Sir Vander'
    ])
  }
];
const NOCTURNE_HEIRLOOMS = {
  Cemetery: 'Haunted Mirror',
  Fool: 'Lucky Coin',
  Pixie: 'Goat',
  Pooka: 'Cursed Gold',
  'Secret Cave': 'Magic Lamp',
  Shepherd: 'Pasture',
  Tracker: 'Pouch'
};
const CARD_ART_EXPANSIONS = {
  adventures: 'adventures',
  alchemy: 'alchemy',
  allies: 'allies',
  'base-set': 'base',
  'base-set-2': 'base',
  'base-set-2-add': 'base',
  cornucopia: 'cornucopia-guilds',
  'cornucopia-2': 'cornucopia-guilds',
  'cornucopia-2-add': 'cornucopia-guilds',
  'dark-ages': 'dark-ages',
  empires: 'empires',
  guilds: 'cornucopia-guilds',
  'guilds-2': 'cornucopia-guilds',
  'guilds-2-add': 'cornucopia-guilds',
  hinterlands: 'hinterlands',
  'hinterlands-2': 'hinterlands',
  'hinterlands-2-add': 'hinterlands',
  intrigue: 'intrigue',
  'intrigue-2': 'intrigue',
  'intrigue-2-add': 'intrigue',
  menagerie: 'menagerie',
  nocturne: 'nocturne',
  plunder: 'plunder',
  promos: 'promos',
  prosperity: 'prosperity',
  'prosperity-2': 'prosperity',
  'prosperity-2-add': 'prosperity',
  renaissance: 'renaissance',
  risingsun: 'rising-sun',
  seaside: 'seaside',
  'seaside-2': 'seaside',
  'seaside-2-add': 'seaside'
};
const CARD_DETAILS_DATA_COMMIT = '6a135a0e488055521a38f6c8db99b305941e8a09';
const CARD_DETAILS_DATA_BASE_URL = `https://raw.githubusercontent.com/sgraaf/dominion-setup/${CARD_DETAILS_DATA_COMMIT}/src/dominion_setup/data/cards`;
const EDITION_FAMILIES = [
  {
    id: 'base-set',
    name: 'Base Set',
    editions: [
      { id: 'first', label: '1st edition', setIds: ['base-set'] },
      { id: 'second', label: '2nd edition', setIds: ['base-set-2'] },
      { id: 'first-updatepack', label: '1st + updatepack', setIds: ['base-set', 'base-set-2-add'] }
    ]
  },
  {
    id: 'intrigue',
    name: 'Intrigue',
    editions: [
      { id: 'first', label: '1st edition', setIds: ['intrigue'] },
      { id: 'second', label: '2nd edition', setIds: ['intrigue-2'] },
      { id: 'first-updatepack', label: '1st + updatepack', setIds: ['intrigue', 'intrigue-2-add'] }
    ]
  },
  {
    id: 'hinterlands',
    name: 'Hinterlands',
    editions: [
      { id: 'first', label: '1st edition', setIds: ['hinterlands'] },
      { id: 'second', label: '2nd edition', setIds: ['hinterlands-2'] },
      { id: 'first-updatepack', label: '1st + updatepack', setIds: ['hinterlands', 'hinterlands-2-add'] }
    ]
  },
  {
    id: 'prosperity',
    name: 'Prosperity',
    editions: [
      { id: 'first', label: '1st edition', setIds: ['prosperity'] },
      { id: 'second', label: '2nd edition', setIds: ['prosperity-2'] },
      { id: 'first-updatepack', label: '1st + updatepack', setIds: ['prosperity', 'prosperity-2-add'] }
    ]
  },
  {
    id: 'seaside',
    name: 'Seaside',
    editions: [
      { id: 'first', label: '1st edition', setIds: ['seaside'] },
      { id: 'second', label: '2nd edition', setIds: ['seaside-2'] },
      { id: 'first-updatepack', label: '1st + updatepack', setIds: ['seaside', 'seaside-2-add'] }
    ]
  },
  {
    id: 'guilds',
    name: 'Guilds',
    editions: [
      { id: 'first', label: '1st edition', setIds: ['guilds'] },
      { id: 'second', label: '2nd edition', setIds: ['guilds-2'] },
      { id: 'first-updatepack', label: '1st + updatepack', setIds: ['guilds', 'guilds-2-add'] }
    ]
  },
  {
    id: 'cornucopia',
    name: 'Cornucopia',
    editions: [
      { id: 'first', label: '1st edition', setIds: ['cornucopia'] },
      { id: 'second', label: '2nd edition', setIds: ['cornucopia-2'] },
      { id: 'first-updatepack', label: '1st + updatepack', setIds: ['cornucopia', 'cornucopia-2-add'] }
    ]
  }
];
const LEGACY_COMBINED_EDITION_IDS = {
  guildscornucopia: 'first',
  'guildscornucopia-2': 'second',
  'guildscornucopia-2-add': 'first-updatepack'
};
const sourceExpansions = window.DOMINION_SETS.map((set, index) => ({
  id: set.id,
  name: set.name,
  releaseYear: RELEASE_YEARS[set.id] || 9999,
  color: EXPANSION_COLORS[index % EXPANSION_COLORS.length],
  cards: set.cards.map((card) => ({
    name: card.name,
    sourceSetId: set.id,
    cost: card.cost,
    isDrawer: Boolean(card.isDrawer),
    isActionSupplier: Boolean(card.isActionSupplier),
    isBuySupplier: Boolean(card.isBuySupplier),
    isTrashing: Boolean(card.isTrashing),
    isLootSupplier: Boolean(card.isLootSupplier),
    isLiaison: Boolean(card.isLiaison),
    isOmen: Boolean(card.isOmen),
    isFate: Boolean(card.isFate),
    isDoom: Boolean(card.isDoom),
    setup: Array.isArray(card.setup) ? [...card.setup] : [],
    typeNames: CARD_TYPE_FLAGS.filter(([flag]) => card[flag]).map(([, type]) => type),
    types: CARD_TYPE_FLAGS.filter(([flag]) => card[flag]).map(([, type]) => type).join(' · ')
  })),
  otherCards: (set.othercards || []).map((card) => ({
    ...card,
    sourceSetId: set.id,
    types: card.type || ''
  })),
  boons: (set.boons || []).map((card) => ({
    ...card,
    sourceSetId: set.id,
    type: 'Boon',
    types: 'Boon'
  })),
  landscapes: LANDSCAPE_GROUPS.flatMap(([group, type]) =>
    (set[group] || []).map((landscape) => ({
      name: landscape.name,
      type,
      cost: landscape.cost,
      sourceSetId: set.id,
      requires: LANDSCAPE_REQUIREMENTS[type] || null
    }))
  )
}));
const sourceExpansionById = new Map(sourceExpansions.map((expansion) => [expansion.id, expansion]));

function findExtraCardPreview(name) {
  const normalizedName = name.trim().toLowerCase();
  for (const expansion of sourceExpansions) {
    const card = [...expansion.cards, ...expansion.otherCards, ...expansion.boons]
      .find((candidate) => candidate.name.trim().toLowerCase() === normalizedName);
    if (card) return { ...card, expansion };
  }
  return null;
}
const editionFamilyBySourceId = new Map();
EDITION_FAMILIES.forEach((family) => {
  family.editions.forEach((edition) => {
    edition.setIds.forEach((id) => editionFamilyBySourceId.set(id, family));
  });
});
const expansions = [];
const addedFamilyIds = new Set();
sourceExpansions.forEach((expansion) => {
  const family = editionFamilyBySourceId.get(expansion.id);
  if (!family) {
    expansions.push(expansion);
  } else if (!addedFamilyIds.has(family.id)) {
    expansions.push({
      id: family.id,
      name: family.name,
      releaseYear: RELEASE_YEARS[family.id] || expansion.releaseYear,
      color: expansion.color,
      editionOptions: family.editions
    });
    addedFamilyIds.add(family.id);
  }
});

const expansionList = document.querySelector('#expansion-list');
const expansionSummary = document.querySelector('#expansion-summary');
const kingdomSizeSelect = document.querySelector('#kingdom-size');
const expansionCountSelect = document.querySelector('#expansion-count');
const minExpansions = document.querySelector('#min-expansions');
const maxExpansions = document.querySelector('#max-expansions');
const minKingdomSize = document.querySelector('#min-kingdom-size');
const maxKingdomSize = document.querySelector('#max-kingdom-size');
const fixedKingdomSize = document.querySelector('#kingdom-size-fixed');
const fixedExpansionCount = document.querySelector('#expansion-count-fixed');
const randomExpansionControls = document.querySelector('#random-expansions-controls');
const expansionRandomExtra = document.querySelector('#expansion-random-extra');
const minLandscapes = document.querySelector('#min-landscapes');
const maxLandscapes = document.querySelector('#max-landscapes');
const landscapeCountSelect = document.querySelector('#landscape-count');
const fixedLandscapeCount = document.querySelector('#landscape-count-fixed');
const randomLandscapeControls = document.querySelector('#random-landscape-controls');
const landscapeRandomExtra = document.querySelector('#landscape-random-extra');
const randomizeKingdomSize = document.querySelector('#randomize-kingdom-size');
const randomKingdomSizeControls = document.querySelector('#random-kingdom-size-controls');
const kingdomSizeRandomExtra = document.querySelector('#kingdom-size-random-extra');
const randomizeExpansions = document.querySelector('#randomize-expansions');
const randomizeLandscapes = document.querySelector('#randomize-landscapes');
const includePrerequisiteLandscapesInCount =
  document.querySelector('#include-prerequisite-landscapes-in-count');
const hideUnowned = document.querySelector('#hide-unowned');
const expansionSort = document.querySelector('#expansion-sort');
const kingdomSort = document.querySelector('#kingdom-sort');
const validationMessage = document.querySelector('#validation-message');
const resultContent = document.querySelector('#result-content');
const resultCount = document.querySelector('#result-count');
const resultStatus = document.querySelector('#result-status');
const guidedDrawToggle = document.querySelector('#guided-draw');
const guidedDrawSettings = document.querySelector('#guided-draw-settings');
const guidedCardRerolls = document.querySelector('#guided-card-rerolls');
const guidedRerollLimit = document.querySelector('#guided-reroll-limit');
const guidedLockExpansions = document.querySelector('#guided-lock-expansions');
const guidedExpansionLockTiming = document.querySelector('#guided-expansion-lock-timing');
const guidedLatestRerollOnly = document.querySelector('#guided-latest-reroll-only');
const cardSearch = document.querySelector('#card-search');
const cardSearchInput = document.querySelector('#card-search-input');
const cardSearchResults = document.querySelector('#card-search-results');
const presetName = document.querySelector('#preset-name');
const presetSelect = document.querySelector('#preset-select');
const presetStatus = document.querySelector('#preset-status');
const loadPresetButton = document.querySelector('#load-preset');
const deletePresetButton = document.querySelector('#delete-preset');
const bannedCardCount = document.querySelector('#banned-card-count');
const bannedCardList = document.querySelector('#banned-card-list');
const unbanAllCardsButton = document.querySelector('#unban-all-cards');
const kingdomName = document.querySelector('#kingdom-name');
const kingdomSelect = document.querySelector('#kingdom-select');
const kingdomLibraryStatus = document.querySelector('#kingdom-library-status');
const loadKingdomButton = document.querySelector('#load-kingdom');
const exportKingdomButton = document.querySelector('#export-kingdom');
const importKingdomButton = document.querySelector('#import-kingdom');
const importKingdomFile = document.querySelector('#import-kingdom-file');
const deleteKingdomButton = document.querySelector('#delete-kingdom');
const saveKingdomButton = document.querySelector('#save-kingdom');
const rerollUnlockedButton = document.querySelector('#reroll-unlocked');
const kingdomSizeStamp = document.querySelector('#kingdom-size-stamp');
const emptyKingdomCount = document.querySelector('#empty-kingdom-count');
const kingdomSizeFooter = document.querySelector('#kingdom-size-footer');
const standardCostGuarantees = document.querySelector('#guarantee-standard-costs');
const includeLandscapesInCostGuarantees = document.querySelector('#include-landscapes-in-cost-guarantees');
const customCostInput = document.querySelector('#custom-cost-input');
const customCostCountInput = document.querySelector('#custom-cost-count');
const addCustomCostButton = document.querySelector('#add-custom-cost');
const customCostTargetsElement = document.querySelector('#custom-cost-targets');
const cardTypeOptionsElement = document.querySelector('#card-type-options');
const specialCardGuaranteeInputs = SPECIAL_CARD_GUARANTEES.map(({ id }) =>
  document.querySelector(`#${id}`)
);

const PRESET_STORAGE_KEY = 'dominion-kingdom-forge-presets';
const KINGDOM_STORAGE_KEY = 'dominion-kingdom-forge-kingdoms';
const OWNED_STORAGE_KEY = 'dominion-kingdom-forge-owned-expansions';
const OWNED_DEFAULTS_VERSION_KEY = 'dominion-kingdom-forge-owned-defaults-v1';
const BANNED_CARDS_STORAGE_KEY = 'dominion-kingdom-forge-banned-cards';
const BANNED_LANDSCAPES_STORAGE_KEY = 'dominion-kingdom-forge-banned-landscapes';
let randomizationMode = 'expansions';
let landscapePoolMode = 'picked';
let kingdomSortMode = 'expansion';
let ownedExpansionIds = new Set();
let bannedCardKeys = new Set();
let bannedLandscapeKeys = new Set();
let lockedCardKeys = new Set();
let excludedCardTypes = new Set();
let customCostTargets = [];
let preferredKingdomSize = DEFAULT_KINGDOM_SIZE;
let preferredExpansionCount = DEFAULT_EXPANSION_COUNT;
let preferredMinExpansions = DEFAULT_EXPANSION_COUNT;
let preferredMaxExpansions = DEFAULT_EXPANSION_COUNT;
let preferredLandscapeCount = DEFAULT_LANDSCAPE_COUNT;
let probabilityWeights = { kingdomSize: {}, expansions: {}, landscapes: {} };
let lastKingdom = null;
let lastLandscapes = [];
let lastLandscapePool = [];
let guidedState = null;
let cardPreview = null;
let cardPreviewSequence = 0;
const cardDetailsRequests = new Map();

function makeOptions(select, values, selectedValue) {
  select.replaceChildren(...values.map((value) => {
    const option = document.createElement('option');
    option.value = String(value);
    option.textContent = String(value);
    option.selected = value === selectedValue;
    return option;
  }));
}

function cardBanKey(setId, cardName) {
  return JSON.stringify([setId, cardName]);
}

function landscapeBanKey(setId, landscapeName) {
  return JSON.stringify([setId, landscapeName]);
}

function initializeBannedLandscapes() {
  const storedValue = localStorage.getItem(BANNED_LANDSCAPES_STORAGE_KEY);
  if (storedValue === null) return;
  const parsed = JSON.parse(storedValue);
  if (!Array.isArray(parsed) || parsed.some((entry) =>
    !entry || typeof entry !== 'object' || typeof entry.setId !== 'string' ||
    typeof entry.name !== 'string' ||
    !sourceExpansionById.has(entry.setId) ||
    !sourceExpansionById.get(entry.setId).landscapes.some((landscape) => landscape.name === entry.name)
  )) {
    throw new Error('Saved landscape bans have an invalid format.');
  }
  bannedLandscapeKeys = new Set(parsed.map((entry) => landscapeBanKey(entry.setId, entry.name)));
}

function saveBannedLandscapes() {
  const entries = [...bannedLandscapeKeys].map((key) => JSON.parse(key));
  localStorage.setItem(BANNED_LANDSCAPES_STORAGE_KEY, JSON.stringify(entries.map(([setId, name]) => ({
    setId,
    name
  }))));
}

function setLandscapeExcluded(setId, landscapeName, excluded) {
  const key = landscapeBanKey(setId, landscapeName);
  const wasExcluded = bannedLandscapeKeys.has(key);
  if (excluded) bannedLandscapeKeys.add(key);
  else bannedLandscapeKeys.delete(key);
  try {
    saveBannedLandscapes();
  } catch (error) {
    if (wasExcluded) bannedLandscapeKeys.add(key);
    else bannedLandscapeKeys.delete(key);
    validationMessage.textContent = `Landscape exclusions could not be saved: ${error.message}`;
    return;
  }
  refreshExpansionControls();
  const remaining = lastLandscapes.filter((landscape) =>
    landscape.sourceSetId !== setId || landscape.name !== landscapeName
  );
  const pool = lastLandscapePool.filter((landscape) =>
    landscape.sourceSetId !== setId || landscape.name !== landscapeName
  );
  if (!lastKingdom) return;
  const requiredTypes = getRequiredLandscapeTypes(lastKingdom.cards);
  const unavailableType = requiredTypes.find((type) =>
    !remaining.some((landscape) => landscape.type === type) &&
    !pool.some((landscape) => landscape.type === type)
  );
  if (unavailableType) {
    renderResults(lastKingdom, remaining, pool);
    resultStatus.textContent =
      `No unbanned ${unavailableType} landscape is available for this Kingdom.`;
    return;
  }
  const requiredLandscapes = requiredTypes.map((type) =>
    remaining.find((landscape) => landscape.type === type) ||
    shuffled(pool.filter((landscape) => landscape.type === type))[0]
  );
  const requiredTypeSet = new Set(requiredTypes);
  const orderedRequired = [
    ...requiredLandscapes.filter((landscape) => landscape.type === 'Prophecy'),
    ...requiredLandscapes.filter((landscape) => landscape.type !== 'Prophecy')
  ];
  renderResults(lastKingdom, [
    ...orderedRequired,
    ...remaining.filter((landscape) => !requiredTypeSet.has(landscape.type))
  ], pool);
}

function initializeBannedCards() {
  const storedValue = localStorage.getItem(BANNED_CARDS_STORAGE_KEY);
  if (storedValue === null) return;
  const parsed = JSON.parse(storedValue);
  if (!Array.isArray(parsed) || parsed.some((entry) =>
    !entry || typeof entry !== 'object' || typeof entry.setId !== 'string' ||
    typeof entry.name !== 'string' ||
    !sourceExpansionById.has(entry.setId) ||
    !sourceExpansionById.get(entry.setId).cards.some((card) => card.name === entry.name)
  )) {
    throw new Error('Saved card bans have an invalid format.');
  }
  bannedCardKeys = new Set(parsed.map((entry) => cardBanKey(entry.setId, entry.name)));
}

function saveBannedCards() {
  const entries = [...bannedCardKeys].map((key) => JSON.parse(key));
  localStorage.setItem(BANNED_CARDS_STORAGE_KEY, JSON.stringify(entries.map(([setId, name]) => ({
    setId,
    name
  }))));
}

function renderBannedCards() {
  const cards = [...bannedCardKeys].map((key) => {
    const [setId, name] = JSON.parse(key);
    return { setId, name, expansion: sourceExpansionById.get(setId) };
  }).sort((a, b) => a.name.localeCompare(b.name) ||
    a.expansion.name.localeCompare(b.expansion.name));
  bannedCardCount.textContent = String(cards.length);
  unbanAllCardsButton.disabled = cards.length === 0;
  if (!cards.length) {
    const empty = document.createElement('p');
    empty.className = 'banned-empty';
    empty.textContent = 'No banned cards.';
    bannedCardList.replaceChildren(empty);
    return;
  }
  const list = document.createElement('ul');
  for (const card of cards) {
    const item = document.createElement('li');
    const text = document.createElement('span');
    text.textContent = `${card.name} · ${card.expansion.name}`;
    const unban = document.createElement('button');
    unban.type = 'button';
    unban.textContent = 'Unban';
    unban.setAttribute('aria-label', `Unban ${card.name}`);
    unban.addEventListener('click', () =>
      setCardExcluded(card.setId, card.name, false)
    );
    item.append(text, unban);
    list.append(item);
  }
  bannedCardList.replaceChildren(list);
}

function unbanAllCards() {
  const previousBans = bannedCardKeys;
  bannedCardKeys = new Set();
  try {
    saveBannedCards();
  } catch (error) {
    bannedCardKeys = previousBans;
    validationMessage.textContent = `Card exclusions could not be saved: ${error.message}`;
    return;
  }
  renderBannedCards();
  refreshExpansionControls();
}

function resetEverythingToDefault() {
  try {
    [
      OWNED_STORAGE_KEY,
      OWNED_DEFAULTS_VERSION_KEY,
      BANNED_CARDS_STORAGE_KEY,
      BANNED_LANDSCAPES_STORAGE_KEY
    ].forEach((key) => localStorage.removeItem(key));
  } catch (error) {
    validationMessage.textContent = `Settings could not be reset: ${error.message}`;
    return;
  }
  window.location.reload();
}

function setCardExcluded(setId, cardName, excluded) {
  const key = cardBanKey(setId, cardName);
  const wasExcluded = bannedCardKeys.has(key);
  if (excluded) bannedCardKeys.add(key);
  else bannedCardKeys.delete(key);
  try {
    saveBannedCards();
  } catch (error) {
    if (wasExcluded) bannedCardKeys.add(key);
    else bannedCardKeys.delete(key);
    validationMessage.textContent = `Card exclusions could not be saved: ${error.message}`;
    refreshExpansionControls();
    return;
  }

  renderBannedCards();
  const previousKingdom = lastKingdom;
  refreshExpansionControls();
  const activeKingdom = guidedState?.active ? guidedState.kingdom : previousKingdom;
  if (excluded && activeKingdom?.cards.some((card) =>
    card.sourceSetId === setId && card.name === cardName
  )) {
    if (guidedState?.active) {
      replaceBannedGuidedCard(cardName);
      return;
    }
    generateKingdom();
    if (lastKingdom === previousKingdom) {
      renderResults({
        ...previousKingdom,
        cards: previousKingdom.cards.filter((card) =>
          card.sourceSetId !== setId || card.name !== cardName
        )
      }, lastLandscapes, lastLandscapePool);
    }
  }
}

function getSelectedSources(expansion) {
  if (!expansion.editionOptions) return [expansion];
  const editionSelect = expansionList.querySelector(`select[data-expansion-id="${expansion.id}"]`);
  const edition = expansion.editionOptions.find((option) => option.id === editionSelect.value);
  return edition.setIds.map((id) => sourceExpansionById.get(id));
}

function renderExpansionCardControls(expansion, container) {
  const cards = getSelectedSources(expansion).flatMap((source) =>
    source.cards.map((card) => ({ ...card, sourceSetName: source.name }))
  ).sort((a, b) => a.name.localeCompare(b.name) || a.sourceSetName.localeCompare(b.sourceSetName));
  const cardRows = cards.map((card) => {
    const label = document.createElement('label');
    label.className = 'expansion-card-ban';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = bannedCardKeys.has(cardBanKey(card.sourceSetId, card.name));
    checkbox.setAttribute('aria-label', `Exclude ${card.name} from ${card.sourceSetName}`);
    checkbox.addEventListener('change', () => {
      setCardExcluded(card.sourceSetId, card.name, checkbox.checked);
    });
    const name = document.createElement('span');
    name.textContent = card.name;
    const status = document.createElement('span');
    status.className = 'card-ban-status';
    status.textContent = checkbox.checked ? 'X' : '';
    status.setAttribute('aria-hidden', 'true');
    label.append(checkbox, status, name);
    return label;
  });
  container.replaceChildren(...cardRows);
}

function renderExpansionLandscapeControls(expansion, container) {
  const landscapes = getSelectedSources(expansion).flatMap((source) =>
    source.landscapes.map((landscape) => ({ ...landscape, sourceSetName: source.name }))
  ).sort((a, b) => a.type.localeCompare(b.type) ||
    a.name.localeCompare(b.name) || a.sourceSetName.localeCompare(b.sourceSetName));
  container.closest('details').hidden = landscapes.length === 0;
  const rows = landscapes.map((landscape) => {
    const label = document.createElement('label');
    label.className = 'expansion-card-ban';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = bannedLandscapeKeys.has(landscapeBanKey(landscape.sourceSetId, landscape.name));
    checkbox.setAttribute('aria-label', `Exclude ${landscape.name} from ${landscape.sourceSetName}`);
    checkbox.addEventListener('change', () => {
      setLandscapeExcluded(landscape.sourceSetId, landscape.name, checkbox.checked);
    });
    const name = document.createElement('span');
    name.textContent = landscape.name;
    const status = document.createElement('span');
    status.className = 'card-ban-status';
    status.textContent = checkbox.checked ? 'X' : '';
    status.setAttribute('aria-hidden', 'true');
    const source = document.createElement('small');
    source.textContent = checkbox.checked ? 'Excluded' : landscape.type;
    label.append(checkbox, name, status, source);
    return label;
  });
  container.replaceChildren(...rows);
}

function initializeCardTypeSettings() {
  cardTypeOptionsElement.replaceChildren(...CARD_TYPE_FLAGS.map(([, type]) => {
    const row = document.createElement('div');
    row.className = 'card-type-option';
    const name = document.createElement('span');
    name.className = 'card-type-name';
    name.textContent = type;
    const excludeLabel = document.createElement('label');
    excludeLabel.className = 'card-type-exclude';
    const exclude = document.createElement('input');
    exclude.type = 'checkbox';
    exclude.dataset.cardTypeExclude = type;
    exclude.setAttribute('aria-label', `Exclude ${type} cards`);
    exclude.addEventListener('change', () => {
      if (exclude.checked) excludedCardTypes.add(type);
      else excludedCardTypes.delete(type);
      refreshExpansionControls();
    });
    excludeLabel.append(exclude, document.createTextNode('Exclude'));
    const minimum = document.createElement('input');
    minimum.type = 'number';
    minimum.min = '0';
    minimum.max = String(DEFAULT_KINGDOM_SIZE);
    minimum.step = '1';
    minimum.value = '0';
    minimum.dataset.cardTypeMinimum = type;
    minimum.setAttribute('aria-label', `Minimum number of ${type} cards`);
    const maximum = document.createElement('input');
    maximum.type = 'number';
    maximum.min = '0';
    maximum.step = '1';
    maximum.value = '';
    maximum.placeholder = 'Any';
    maximum.dataset.cardTypeMaximum = type;
    maximum.setAttribute('aria-label', `Maximum number of ${type} cards`);
    const ifSingle = document.createElement('input');
    ifSingle.type = 'number';
    ifSingle.min = '0';
    ifSingle.max = String(DEFAULT_KINGDOM_SIZE);
    ifSingle.step = '1';
    ifSingle.value = '0';
    ifSingle.dataset.cardTypeIfSingle = type;
    ifSingle.setAttribute('aria-label', `Minimum number of ${type} cards if exactly one is initially drawn`);
    const makeBound = (labelText, input) => {
      const label = document.createElement('label');
      label.className = 'card-type-bound';
      const caption = document.createElement('span');
      caption.textContent = labelText;
      label.append(caption, input);
      return label;
    };
    const nameAndExclude = document.createElement('div');
    nameAndExclude.className = 'card-type-name-control';
    nameAndExclude.append(name, excludeLabel);
    row.append(
      nameAndExclude,
      makeBound('Min', minimum),
      makeBound('Max', maximum),
      makeBound('If 1', ifSingle)
    );
    return row;
  }));
}

function getCardTypeSettings() {
  return [...cardTypeOptionsElement.querySelectorAll('input[data-card-type-minimum]')]
    .map((minimum) => {
      const type = minimum.dataset.cardTypeMinimum;
      return {
        type,
        min: Number(minimum.value),
        max: cardTypeOptionsElement.querySelector(`input[data-card-type-maximum="${type}"]`).value.trim()
          ? Number(cardTypeOptionsElement.querySelector(`input[data-card-type-maximum="${type}"]`).value)
          : Infinity,
        ifSingle: Number(cardTypeOptionsElement.querySelector(`input[data-card-type-if-single="${type}"]`).value)
      };
    });
}

function getRequiredTypeTargets(initialCards = null, kingdomSize = Number(kingdomSizeSelect.value), settings = getCardTypeSettings()) {
  const targets = settings.flatMap((setting) => {
    const conditionalMinimum = initialCards &&
      initialCards.filter((card) => card.typeNames.includes(setting.type)).length === 1
      ? setting.ifSingle
      : 0;
    const count = Math.max(setting.min, conditionalMinimum);
    return count > 0 || setting.max < kingdomSize
      ? [{
        type: setting.type,
        label: setting.type,
        count,
        max: Math.min(setting.max, kingdomSize),
        matches: (card) => card.typeNames.includes(setting.type)
      }]
      : [];
  });
  SPECIAL_CARD_GUARANTEES.forEach(({ id, label, matches }) => {
    if (!document.querySelector(`#${id}`).checked) return;
    targets.push({ type: 'special', label, count: 1, max: kingdomSize, matches });
  });
  return targets;
}

function renderExpansionOptions() {
  expansionList.replaceChildren(...expansions.map((expansion) => {
    const option = document.createElement('div');
    option.className = 'expansion-option';
    option.dataset.expansionId = expansion.id;
    const label = document.createElement('label');
    label.className = 'expansion-toggle';
    const swatch = document.createElement('span');
    swatch.className = 'expansion-swatch';
    swatch.style.setProperty('--swatch', expansion.color);
    swatch.setAttribute('aria-hidden', 'true');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.value = expansion.id;
    checkbox.checked = expansion.id === 'base-set';
    checkbox.dataset.expansionId = expansion.id;
    const name = document.createElement('span');
    name.className = 'expansion-name';
    name.textContent = expansion.name;
    label.append(swatch, checkbox, name);

    const count = document.createElement('span');
    count.className = 'expansion-count';
    count.dataset.expansionCount = expansion.id;
    const ownedLabel = document.createElement('label');
    ownedLabel.className = 'expansion-owned-toggle';
    const ownedCheckbox = document.createElement('input');
    ownedCheckbox.type = 'checkbox';
    ownedCheckbox.checked = ownedExpansionIds.has(expansion.id);
    ownedCheckbox.dataset.ownedExpansionId = expansion.id;
    ownedCheckbox.setAttribute('aria-label', `Mark ${expansion.name} as owned`);
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) {
        ownedExpansionIds.add(expansion.id);
        ownedCheckbox.checked = true;
        saveOwnedExpansionIds();
      }
      refreshExpansionControls();
    });
    ownedCheckbox.addEventListener('change', () => {
      if (ownedCheckbox.checked) ownedExpansionIds.add(expansion.id);
      else {
        ownedExpansionIds.delete(expansion.id);
        checkbox.checked = false;
      }
      saveOwnedExpansionIds();
      refreshExpansionControls();
    });
    const ownedText = document.createElement('span');
    ownedText.textContent = 'Owned';
    ownedLabel.append(ownedCheckbox, ownedText);
    option.append(label, count, ownedLabel);
    if (expansion.editionOptions) {
      const editionSelect = document.createElement('select');
      editionSelect.className = 'expansion-edition';
      editionSelect.dataset.expansionId = expansion.id;
      editionSelect.setAttribute('aria-label', `${expansion.name} edition`);
      const editionOrder = [...expansion.editionOptions].sort((a, b) =>
        (a.id === 'second' ? -1 : 0) - (b.id === 'second' ? -1 : 0)
      );
      editionSelect.replaceChildren(...editionOrder.map((edition) => {
        const editionOption = document.createElement('option');
        editionOption.value = edition.id;
        editionOption.textContent = edition.label;
        return editionOption;
      }));
      editionSelect.value = 'second';
      editionSelect.addEventListener('change', refreshExpansionControls);
      option.append(editionSelect);
    }
    const cardManagement = document.createElement('details');
    cardManagement.className = 'expansion-card-management';
    const cardSummary = document.createElement('summary');
    cardSummary.textContent = 'Manage individual cards';
    const cardList = document.createElement('div');
    cardList.className = 'expansion-card-list';
    cardManagement.append(cardSummary, cardList);
    option.append(cardManagement);
    const landscapeManagement = document.createElement('details');
    landscapeManagement.className = 'expansion-card-management';
    const landscapeSummary = document.createElement('summary');
    landscapeSummary.textContent = 'Manage individual landscapes';
    const landscapeList = document.createElement('div');
    landscapeList.className = 'expansion-card-list';
    landscapeManagement.append(landscapeSummary, landscapeList);
    option.append(landscapeManagement);
    return option;
  }));
  sortExpansionOptions();
  refreshExpansionControls();
}

function sortExpansionOptions() {
  const ordered = [...expansions].sort((a, b) => {
    if (expansionSort.value === 'release' && a.releaseYear !== b.releaseYear) {
      return a.releaseYear - b.releaseYear;
    }
    return a.name.localeCompare(b.name);
  });
  for (const expansion of ordered) {
    const row = expansionList.querySelector(`[data-expansion-id="${expansion.id}"].expansion-option`);
    if (row) expansionList.append(row);
  }
}

function getEnabledExpansions() {
  const enabledIds = new Set(
    [...expansionList.querySelectorAll('input[data-expansion-id]:checked')].map((input) => input.value)
  );
  return expansions
    .filter((expansion) => enabledIds.has(expansion.id) &&
      (!hideUnowned.checked || ownedExpansionIds.has(expansion.id)))
    .map(getSelectedExpansion);
}

function getSelectedExpansion(expansion) {
  const selectedSources = getSelectedSources(expansion);
  return {
    ...expansion,
    editionId: expansion.editionOptions
      ? expansionList.querySelector(`select[data-expansion-id="${expansion.id}"]`).value
      : undefined,
    cards: selectedSources.flatMap((source) => source.cards),
    landscapes: selectedSources.flatMap((source) => source.landscapes)
  };
}

function getLandscapeCount(sourceExpansions) {
  return sourceExpansions.reduce((count, expansion) =>
    count + expansion.landscapes.filter((landscape) =>
      !bannedLandscapeKeys.has(landscapeBanKey(landscape.sourceSetId, landscape.name))
    ).length, 0);
}

function getRequiredCostTargets() {
  const targets = new Map(customCostTargets.map(({ cost, count }) => [cost, count]));
  if (standardCostGuarantees.checked) {
    [2, 3, 4, 5].forEach((cost) => targets.set(cost, Math.max(1, targets.get(cost) || 0)));
  }
  return [...targets].map(([cost, count]) => ({ cost, count }))
    .sort((a, b) => a.cost - b.cost);
}

function hasExactCost(item, target) {
  const cost = item.cost || {};
  if (!Object.keys(cost).length) return false;
  return (cost.treasure || 0) === target &&
    (cost.debt || 0) === 0 &&
    (cost.potion || 0) === 0;
}

function costIsCovered(
  target,
  cards,
  landscapes,
  includeLandscapes = includeLandscapesInCostGuarantees.checked
) {
  return costCount(target.cost, cards, landscapes, includeLandscapes) >= target.count;
}

function costCount(cost, cards, landscapes, includeLandscapes = includeLandscapesInCostGuarantees.checked) {
  return cards.filter((card) => hasExactCost(card, cost)).length +
    (includeLandscapes ? landscapes.filter((landscape) => hasExactCost(landscape, cost)).length : 0);
}

function getUnmetCostTargets(cards, landscapes, targets = getRequiredCostTargets()) {
  return targets
    .map((target) => ({
      ...target,
      missing: Math.max(0, target.count - costCount(target.cost, cards, landscapes))
    }))
    .filter((target) => target.missing > 0);
}

function renderCustomCostTargets() {
  customCostTargetsElement.replaceChildren(...customCostTargets.map(({ cost, count }) => {
    const chip = document.createElement('span');
    chip.className = 'custom-cost-chip';
    const text = document.createElement('span');
    text.textContent = `Exact $${cost} · ${count} card${count === 1 ? '' : 's'}`;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = '×';
    remove.setAttribute('aria-label', `Remove exact cost $${cost} guarantee`);
    remove.addEventListener('click', () => {
      customCostTargets = customCostTargets.filter((value) => value.cost !== cost);
      renderCustomCostTargets();
      refreshCostCoverage();
    });
    chip.append(text, remove);
    return chip;
  }));
}

function addCustomCostTarget() {
  const rawTarget = customCostInput.value.trim();
  const target = Number(rawTarget);
  const count = Number(customCostCountInput.value);
  if (!rawTarget || !Number.isSafeInteger(target) || target < 0) {
    customCostInput.setCustomValidity('Enter a whole-number cost of 0 or more.');
    customCostInput.reportValidity();
    return;
  }
  customCostInput.setCustomValidity('');
  if (!Number.isSafeInteger(count) || count < 1) {
    customCostCountInput.setCustomValidity('Enter a whole-number card count of 1 or more.');
    customCostCountInput.reportValidity();
    return;
  }
  customCostCountInput.setCustomValidity('');
  const existing = customCostTargets.find((value) => value.cost === target);
  if (existing) existing.count = count;
  else customCostTargets.push({ cost: target, count });
  customCostInput.value = '';
  customCostCountInput.value = '1';
  renderCustomCostTargets();
  refreshCostCoverage();
}

function refreshCostCoverage() {
  if (lastKingdom) renderResults(lastKingdom, lastLandscapes, lastLandscapePool);
}

function updateKingdomSizeLabels(size) {
  kingdomSizeStamp.textContent = String(size);
  emptyKingdomCount.textContent = String(size);
  kingdomSizeFooter.textContent = String(size);
}

function renderProbabilityWeights(containerId, weightKey, min, max) {
  const container = document.querySelector(`#${containerId}`);
  const currentWeights = probabilityWeights[weightKey];
  const controls = [];
  for (let value = min; value <= max; value += 1) {
    const label = document.createElement('label');
    label.className = 'probability-option';
    const title = document.createElement('span');
    title.textContent = `${value} · odds`;
    const input = document.createElement('input');
    input.type = 'number';
    input.min = '0';
    input.max = '100';
    input.step = '1';
    input.value = String(currentWeights[value] === undefined ? 1 : currentWeights[value]);
    input.setAttribute('aria-label', `Likelihood weight for ${value}`);
    input.addEventListener('change', () => {
      const weight = Number(input.value);
      if (!Number.isInteger(weight) || weight < 0 || weight > 100) {
        input.setCustomValidity('Enter a whole-number weight from 0 to 100.');
        input.reportValidity();
        return;
      }
      input.setCustomValidity('');
      probabilityWeights[weightKey][value] = weight;
    });
    label.append(title, input);
    controls.push(label);
  }
  const note = document.createElement('p');
  note.className = 'probability-note';
  note.textContent = 'Weights are relative: 0 excludes a value; equal weights give each value equal odds.';
  controls.push(note);
  container.replaceChildren(...controls);
}

function refreshExpansionControls() {
  const enabled = getEnabledExpansions();
  const enabledCount = enabled.length;
  let ownedCount = 0;
  for (const expansion of expansions) {
    const count = expansionList.querySelector(`[data-expansion-count="${expansion.id}"]`);
    const selected = expansion.editionOptions ? getSelectedExpansion(expansion) : expansion;
    count.textContent = `${cardsFrom([selected]).length} cards`;
    renderExpansionCardControls(
      expansion,
      expansionList.querySelector(`[data-expansion-id="${expansion.id}"] .expansion-card-list`)
    );
    renderExpansionLandscapeControls(
      expansion,
      expansionList.querySelector(`[data-expansion-id="${expansion.id}"] .expansion-card-management:last-child .expansion-card-list`)
    );
    if (ownedExpansionIds.has(expansion.id)) ownedCount += 1;
    const row = expansionList.querySelector(`[data-expansion-id="${expansion.id}"].expansion-option`);
    row.hidden = hideUnowned.checked && !ownedExpansionIds.has(expansion.id);
  }
  expansionSummary.textContent = `${enabledCount} of ${expansions.length} expansions enabled · ${ownedCount} owned`;
  const availableCards = cardsFrom(enabled).length;
  const kingdomSizeValues = Array.from({ length: Math.max(1, availableCards) }, (_, index) => index + 1);
  const kingdomSize = Math.max(1, Math.min(preferredKingdomSize, availableCards || 1));
  makeOptions(kingdomSizeSelect, kingdomSizeValues, kingdomSize);
  updateKingdomSizeLabels(kingdomSize);

  const currentMinKingdomSize = Number(minKingdomSize.value) || DEFAULT_KINGDOM_SIZE;
  const currentMaxKingdomSize = Number(maxKingdomSize.value) || DEFAULT_KINGDOM_SIZE;
  const minKingdomSizeValue = Math.max(1, Math.min(currentMinKingdomSize, availableCards || 1));
  const maxKingdomSizeValue = Math.max(minKingdomSizeValue, Math.min(currentMaxKingdomSize, availableCards || 1));
  const kingdomSizeRange = Array.from({ length: Math.max(1, availableCards) }, (_, index) => index + 1);
  makeOptions(minKingdomSize, kingdomSizeRange, minKingdomSizeValue);
  makeOptions(maxKingdomSize, kingdomSizeRange, maxKingdomSizeValue);
  fixedKingdomSize.hidden = randomizeKingdomSize.checked;
  randomKingdomSizeControls.hidden = !randomizeKingdomSize.checked;
  kingdomSizeRandomExtra.classList.toggle('is-visible', randomizeKingdomSize.checked);
  kingdomSizeRandomExtra.setAttribute('aria-hidden', String(!randomizeKingdomSize.checked));
  if (!randomizeKingdomSize.checked) kingdomSizeRandomExtra.querySelector('details').open = false;
  fixedExpansionCount.hidden = randomizeExpansions.checked;
  randomExpansionControls.hidden = !randomizeExpansions.checked;
  expansionRandomExtra.classList.toggle('is-visible', randomizeExpansions.checked);
  expansionRandomExtra.setAttribute('aria-hidden', String(!randomizeExpansions.checked));
  if (!randomizeExpansions.checked) expansionRandomExtra.querySelector('details').open = false;
  fixedLandscapeCount.hidden = randomizeLandscapes.checked;
  randomLandscapeControls.hidden = !randomizeLandscapes.checked;
  landscapeRandomExtra.classList.toggle('is-visible', randomizeLandscapes.checked);
  landscapeRandomExtra.setAttribute('aria-hidden', String(!randomizeLandscapes.checked));
  if (!randomizeLandscapes.checked) landscapeRandomExtra.querySelector('details').open = false;

  const expansionCapacity = Math.max(1, Math.min(
    enabledCount,
    randomizeKingdomSize.checked ? maxKingdomSizeValue : kingdomSize
  ));
  const expansionValues = Array.from({ length: expansionCapacity }, (_, index) => index + 1);
  makeOptions(expansionCountSelect, expansionValues,
    Math.min(preferredExpansionCount, expansionCapacity));
  makeOptions(minExpansions, expansionValues, Math.min(preferredMinExpansions, expansionCapacity));
  makeOptions(maxExpansions, expansionValues, Math.max(1,
    Math.min(preferredMaxExpansions, expansionCapacity)));
  renderProbabilityWeights('kingdom-size-weights', 'kingdomSize', minKingdomSizeValue, maxKingdomSizeValue);
  renderProbabilityWeights('expansion-weights', 'expansions',
    Number(minExpansions.value), Number(maxExpansions.value));

  const landscapeCount = getLandscapeCount(sourceExpansions);
  const landscapeValues = Array.from({ length: landscapeCount + 1 }, (_, index) => index);
  makeOptions(landscapeCountSelect, landscapeValues,
    Math.min(preferredLandscapeCount, landscapeCount));
  const currentMinLandscapes = Number(minLandscapes.value);
  const currentMaxLandscapes = Number(maxLandscapes.value);
  makeOptions(minLandscapes, landscapeValues, Math.min(
    Number.isInteger(currentMinLandscapes) ? currentMinLandscapes : 0,
    landscapeCount
  ));
  makeOptions(maxLandscapes, landscapeValues, Math.min(
    Number.isInteger(currentMaxLandscapes) ? currentMaxLandscapes : Math.min(3, landscapeCount),
    landscapeCount
  ));
  renderProbabilityWeights('landscape-weights', 'landscapes',
    Number(minLandscapes.value), Number(maxLandscapes.value));
  for (const input of cardTypeOptionsElement.querySelectorAll('input[data-card-type-minimum]')) {
    const type = input.dataset.cardTypeMinimum;
    const ifSingle = cardTypeOptionsElement.querySelector(`input[data-card-type-if-single="${type}"]`);
    ifSingle.max = String(randomizeKingdomSize.checked ? maxKingdomSizeValue : kingdomSize);
  }
  renderCardSearchResults();
}

function setupRangeSelects() {
  makeOptions(kingdomSizeSelect, [DEFAULT_KINGDOM_SIZE], DEFAULT_KINGDOM_SIZE);
  makeOptions(expansionCountSelect, [DEFAULT_EXPANSION_COUNT], DEFAULT_EXPANSION_COUNT);
  makeOptions(minKingdomSize, [DEFAULT_KINGDOM_SIZE], DEFAULT_KINGDOM_SIZE);
  makeOptions(maxKingdomSize, [DEFAULT_KINGDOM_SIZE], DEFAULT_KINGDOM_SIZE);
  makeOptions(minExpansions, [DEFAULT_EXPANSION_COUNT], DEFAULT_EXPANSION_COUNT);
  makeOptions(maxExpansions, [DEFAULT_EXPANSION_COUNT], DEFAULT_EXPANSION_COUNT);
  makeOptions(landscapeCountSelect, [0, 1, 2], DEFAULT_LANDSCAPE_COUNT);
  makeOptions(minLandscapes, [0, 1, 2], 0);
  makeOptions(maxLandscapes, [0, 1, 2], DEFAULT_LANDSCAPE_COUNT);
}

function initializeExpansionOwnership() {
  try {
    const storedValue = localStorage.getItem(OWNED_STORAGE_KEY);
    if (storedValue !== null) {
      const parsed = JSON.parse(storedValue);
      const knownIds = new Set(expansions.map((expansion) => expansion.id));
      if (!Array.isArray(parsed) || parsed.some((id) => typeof id !== 'string' || !knownIds.has(id))) {
        throw new Error('Saved owned-expansion settings have an invalid format.');
      }
      ownedExpansionIds = new Set(parsed);
    }
    if (localStorage.getItem(OWNED_DEFAULTS_VERSION_KEY) === null) {
      ownedExpansionIds.add('base-set');
      localStorage.setItem(OWNED_STORAGE_KEY, JSON.stringify([...ownedExpansionIds]));
      localStorage.setItem(OWNED_DEFAULTS_VERSION_KEY, '1');
    }
  } catch (error) {
    validationMessage.textContent = error instanceof Error
      ? error.message
      : 'Owned expansion settings could not be loaded.';
  }
}

function saveOwnedExpansionIds() {
  try {
    localStorage.setItem(OWNED_STORAGE_KEY, JSON.stringify([...ownedExpansionIds]));
    validationMessage.textContent = '';
  } catch (error) {
    validationMessage.textContent = error instanceof Error
      ? `Owned expansion settings could not be saved: ${error.message}`
      : 'Owned expansion settings could not be saved.';
  }
}

function setSegment(buttonIds, activeId) {
  for (const id of buttonIds) {
    const button = document.querySelector(`#${id}`);
    const active = id === activeId;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  }
}

function shuffled(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function weightedRandomInteger(min, max, weights) {
  const choices = [];
  let totalWeight = 0;
  for (let value = min; value <= max; value += 1) {
    const weight = weights[value] === undefined ? 1 : weights[value];
    totalWeight += weight;
    choices.push({ value, cumulativeWeight: totalWeight });
  }
  if (totalWeight <= 0) {
    throw new Error('At least one value in each advanced odds range must have a weight above 0.');
  }
  const draw = Math.random() * totalWeight;
  return choices.find((choice) => draw < choice.cumulativeWeight).value;
}
function cardsFrom(sourceExpansions, includeUnavailable = false, includeExcludedTypes = false) {
  const cardVariants = new Map();
  const available = (card) => includeUnavailable ||
    (!bannedCardKeys.has(cardBanKey(card.sourceSetId, card.name)) &&
      (includeExcludedTypes || !card.typeNames.some((type) => excludedCardTypes.has(type))));
  sourceExpansions.forEach((expansion, expansionIndex) => {
    for (const card of expansion.cards) {
      if (!available(card)) continue;
      if (!cardVariants.has(card.name)) cardVariants.set(card.name, []);
      cardVariants.get(card.name).push({ card, expansionIndex });
    }
  });

  const cardOwners = new Map();
  function assignCardToExpansion(expansionIndex, seenNames) {
    for (const card of sourceExpansions[expansionIndex].cards) {
      if (!available(card) || seenNames.has(card.name)) continue;
      seenNames.add(card.name);
      const currentOwner = cardOwners.get(card.name);
      if (currentOwner === undefined || assignCardToExpansion(currentOwner, seenNames)) {
        cardOwners.set(card.name, expansionIndex);
        return true;
      }
    }
    return false;
  }

  sourceExpansions.forEach((_, expansionIndex) => {
    assignCardToExpansion(expansionIndex, new Set());
  });

  return [...cardVariants].map(([name, variants]) => {
    const ownerIndex = cardOwners.get(name);
    const variant = variants.find(({ expansionIndex }) => expansionIndex === ownerIndex) || variants[0];
    return { ...variant.card, expansion: sourceExpansions[variant.expansionIndex] };
  });
}

function chooseExpansions(enabled, count, kingdomSize) {
  if (count === 1) {
    const eligible = enabled.filter((expansion) => cardsFrom([expansion]).length >= kingdomSize);
    if (!eligible.length) throw new Error(`No enabled set has ${kingdomSize} distinct Kingdom cards.`);
    return shuffled(eligible).slice(0, 1);
  }

  for (let attempt = 0; attempt < 100; attempt += 1) {
    const chosen = shuffled(enabled).slice(0, count);
    const cardPool = cardsFrom(chosen);
    const representedExpansions = new Set(cardPool.map((card) => card.expansion.id));
    if (cardPool.length >= kingdomSize && representedExpansions.size === chosen.length) return chosen;
  }
  throw new Error(`The selected number of sets cannot provide ${kingdomSize} distinct Kingdom cards.`);
}

function ensureKingdomRequirements(cards, chosenExpansions, requiredCosts, typeRequirements) {
  const result = [...cards];
  const cardPool = cardsFrom(chosenExpansions);
  const requirements = [
    ...requiredCosts.map((target) => ({
      label: `Exact $${target.cost}`,
      count: target.count,
      max: Infinity,
      matches: (card) => hasExactCost(card, target.cost)
    })),
    ...typeRequirements
  ];

  const tryReplacement = (target, candidate, replacingMatchingCard, increasesTarget) => {
    const expansionCounts = new Map();
    result.forEach((card) => {
      expansionCounts.set(card.expansion.id, (expansionCounts.get(card.expansion.id) || 0) + 1);
    });
    const currentTargetCount = result.filter(target.matches).length;
    return result.findIndex((card, index) => {
      if (card.name === candidate.name ||
          !replacingMatchingCard(card) ||
          (expansionCounts.get(card.expansion.id) <= 1 && candidate.expansion.id !== card.expansion.id)) {
        return false;
      }
      const trial = [...result];
      trial[index] = candidate;
      const updatedTargetCount = trial.filter(target.matches).length;
      if (increasesTarget ? updatedTargetCount <= currentTargetCount : updatedTargetCount >= currentTargetCount) {
        return false;
      }
      return requirements.every((other) => {
        const current = result.filter(other.matches).length;
        const updated = trial.filter(other.matches).length;
        const preservesMinimum = current < other.count ? updated >= current : updated >= other.count;
        const preservesMaximum = current > other.max ? updated <= current : updated <= other.max;
        return preservesMinimum && preservesMaximum;
      });
    });
  };

  for (const requirement of requirements) {
    while (result.filter(requirement.matches).length < requirement.count) {
      const candidates = shuffled(cardPool.filter((card) =>
        requirement.matches(card) && !result.some((selected) => selected.name === card.name)
      ));
      let replacement;
      let replacementIndex = -1;
      for (const candidate of candidates) {
        const index = tryReplacement(requirement, candidate, () => true, true);
        if (index !== -1) {
          replacement = candidate;
          replacementIndex = index;
          break;
        }
      }
      if (!replacement) break;
      result[replacementIndex] = replacement;
    }
    while (result.filter(requirement.matches).length > requirement.max) {
      const candidates = shuffled(cardPool.filter((card) =>
        !requirement.matches(card) && !result.some((selected) => selected.name === card.name)
      ));
      let replacement;
      let replacementIndex = -1;
      for (const candidate of candidates) {
        const index = tryReplacement(requirement, candidate, requirement.matches, false);
        if (index !== -1) {
          replacement = candidate;
          replacementIndex = index;
          break;
        }
      }
      if (!replacement) break;
      result[replacementIndex] = replacement;
    }
  }
  return result;
}

function getUnmetTypeTargets(cards, targets = getRequiredTypeTargets()) {
  return targets
    .map((target) => {
      const found = cards.filter(target.matches).length;
      return {
        ...target,
        found,
        missing: Math.max(0, target.count - found),
        excess: Math.max(0, found - target.max)
      };
    })
    .filter((target) => target.missing > 0 || target.excess > 0);
}

function getTypeExclusionError(typeSettings) {
  const excluded = new Set([...cardTypeOptionsElement.querySelectorAll('input[data-card-type-exclude]:checked')]
    .map((input) => input.dataset.cardTypeExclude));
  const conflict = typeSettings.find((setting) =>
    excluded.has(setting.type) && (setting.min > 0 || setting.ifSingle > 0)
  );
  return conflict ? `${conflict.type} cards cannot be excluded while a minimum is set.` : '';
}

function getSettings() {
  const enabled = getEnabledExpansions();
  const selectedKingdomSize = Number(kingdomSizeSelect.value);
  const cardTypeSettings = getCardTypeSettings();
  const minCards = Number(minKingdomSize.value);
  const maxCards = Number(maxKingdomSize.value);
  const minKingdomExpansions = Math.min(randomizeExpansions.checked
    ? Number(minExpansions.value)
    : Number(expansionCountSelect.value), enabled.length);
  const maxKingdomExpansions = Math.min(randomizeExpansions.checked
    ? Number(maxExpansions.value)
    : Number(expansionCountSelect.value), enabled.length);
  const minLandscapeCount = randomizeLandscapes.checked
    ? Number(minLandscapes.value)
    : Number(landscapeCountSelect.value);
  const maxLandscapeCount = randomizeLandscapes.checked
    ? Number(maxLandscapes.value)
    : Number(landscapeCountSelect.value);

  if (!enabled.length) return { error: 'Enable at least one expansion to build a kingdom.' };
  if (cardTypeSettings.some((setting) =>
    !Number.isSafeInteger(setting.min) || setting.min < 0 ||
    (setting.max !== Infinity && (!Number.isSafeInteger(setting.max) || setting.max < 0)) ||
    !Number.isSafeInteger(setting.ifSingle) || setting.ifSingle < 0
  )) {
    return { error: 'Card type limits must be whole numbers of 0 or more.' };
  }
  if (cardTypeSettings.some((setting) => setting.min > setting.max)) {
    return { error: 'A card type minimum cannot exceed its maximum.' };
  }
  if (cardTypeSettings.some((setting) => setting.ifSingle === 1)) {
    return { error: 'The “If 1” card type target must be 0 or at least 2.' };
  }
  const typeExclusionError = getTypeExclusionError(cardTypeSettings);
  if (typeExclusionError) return { error: typeExclusionError };
  if (cardTypeSettings.some((setting) =>
    Math.max(setting.min, setting.ifSingle) > (randomizeKingdomSize.checked ? maxCards : selectedKingdomSize)
  )) {
    return { error: 'A card type minimum or “If 1” target cannot exceed the Kingdom card count.' };
  }
  const availableCards = cardsFrom(enabled).length;
  if (randomizeKingdomSize.checked && minCards > maxCards) {
    return { error: 'The minimum Kingdom card count cannot exceed the maximum.' };
  }
  if (randomizeKingdomSize.checked && maxCards > availableCards) {
    return { error: `Only ${availableCards} distinct Kingdom cards are available from enabled sets.` };
  }
  if (minKingdomExpansions > maxKingdomExpansions) {
    return { error: 'The minimum number of expansions cannot exceed the maximum.' };
  }
  if (randomizeKingdomSize.checked && Math.max(minCards, minKingdomExpansions) > maxCards) {
    return { error: 'The maximum Kingdom card count cannot be less than your minimum expansion count.' };
  }
  const kingdomSize = randomizeKingdomSize.checked
    ? weightedRandomInteger(Math.max(minCards, minKingdomExpansions), maxCards, probabilityWeights.kingdomSize)
    : selectedKingdomSize;
  if (availableCards < kingdomSize) return { error: `Only ${availableCards} distinct Kingdom cards are available from enabled sets.` };
  if (minKingdomExpansions > kingdomSize ||
      (!randomizeKingdomSize.checked && maxKingdomExpansions > kingdomSize)) {
    return { error: 'The number of expansions cannot exceed the number of Kingdom cards.' };
  }
  if (minLandscapeCount > maxLandscapeCount) return { error: 'The minimum number of landscapes cannot exceed the maximum.' };

  return {
    enabled,
    kingdomSize,
    minKingdomExpansions,
    maxKingdomExpansions,
    minLandscapeCount,
    maxLandscapeCount,
    randomizeLandscapeCount: randomizeLandscapes.checked,
    cardTypeSettings
  };
}

function chooseKingdom(settings, requiredCosts, selectedExpansions = null, mode = randomizationMode) {
  const targetExpansionCount = selectedExpansions
    ? selectedExpansions.length
    : weightedRandomInteger(
      settings.minKingdomExpansions,
      Math.min(settings.maxKingdomExpansions, settings.kingdomSize),
      probabilityWeights.expansions
    );
  const allCards = cardsFrom(settings.enabled);
  if (allCards.length < settings.kingdomSize) {
    throw new Error(`Only ${allCards.length} distinct Kingdom cards are available; ${settings.kingdomSize} are needed.`);
  }

  let cards;
  let chosenExpansions = selectedExpansions;
  if (mode === 'expansions') {
    const effectiveExpansionCount = Math.min(targetExpansionCount, settings.enabled.length);
    chosenExpansions = chosenExpansions ||
      chooseExpansions(settings.enabled, effectiveExpansionCount, settings.kingdomSize);
    const cardPool = cardsFrom(chosenExpansions);
    if (cardPool.length < settings.kingdomSize) {
      throw new Error(`The chosen expansions have only ${cardPool.length} distinct cards; ${settings.kingdomSize} are needed.`);
    }
    cards = chosenExpansions.map((expansion) =>
      cardPool.find((card) => card.expansion.id === expansion.id)
    );
    const usedNames = new Set(cards.map((card) => card.name));
    const additions = shuffled(cardPool.filter((card) => !usedNames.has(card.name)))
      .slice(0, settings.kingdomSize - cards.length);
    cards.push(...additions);
  } else {
    cards = shuffled(allCards).slice(0, settings.kingdomSize);
    const effectiveExpansionCount = Math.min(targetExpansionCount, settings.enabled.length);
    chosenExpansions = chosenExpansions ||
      chooseExpansions(settings.enabled, effectiveExpansionCount, settings.kingdomSize);
    const chosenIds = new Set(chosenExpansions.map((expansion) => expansion.id));
    const retained = cards.filter((card) => chosenIds.has(card.expansion.id));
    const retainedIds = new Set(retained.map((card) => card.expansion.id));
    const chosenCards = cardsFrom(chosenExpansions);
    const usedNames = new Set(retained.map((card) => card.name));
    const missingExpansions = chosenExpansions.filter((expansion) => !retainedIds.has(expansion.id));

    for (const expansion of missingExpansions) {
      const replacement = shuffled(chosenCards.filter((card) =>
        card.expansion.id === expansion.id && !usedNames.has(card.name)
      ))[0];
      if (!replacement) throw new Error(`Could not draw a unique Kingdom card from ${expansion.name}.`);
      retained.push(replacement);
      usedNames.add(replacement.name);
    }

    cards = retained;
    while (cards.length > settings.kingdomSize) {
      const expansionCounts = new Map();
      cards.forEach((card) => {
        expansionCounts.set(card.expansion.id, (expansionCounts.get(card.expansion.id) || 0) + 1);
      });
      const removable = cards.filter((card) => expansionCounts.get(card.expansion.id) > 1);
      if (!removable.length) throw new Error('Could not fit one card from each chosen expansion in the kingdom.');
      const removed = shuffled(removable)[0];
      cards.splice(cards.indexOf(removed), 1);
      usedNames.delete(removed.name);
    }
    const fillPool = shuffled(chosenCards.filter((card) => !usedNames.has(card.name)));
    const additions = fillPool.slice(0, settings.kingdomSize - cards.length);
    cards.push(...additions);
    additions.forEach((card) => usedNames.add(card.name));
    if (cards.length !== settings.kingdomSize) throw new Error(`Could not draw ${settings.kingdomSize} distinct Kingdom cards.`);
  }

  const typeRequirements = getRequiredTypeTargets(
    cards,
    settings.kingdomSize,
    settings.cardTypeSettings
  );
  cards = ensureKingdomRequirements(cards, chosenExpansions, requiredCosts, typeRequirements);
  return { cards: shuffled(cards), expansions: chosenExpansions, typeRequirements };
}

function getLandscapePool(sourceExpansions) {
  return sourceExpansions.flatMap((expansion) =>
    expansion.landscapes
      .filter((landscape) =>
        !bannedLandscapeKeys.has(landscapeBanKey(landscape.sourceSetId, landscape.name))
      )
      .map((landscape) => ({ ...landscape, expansion }))
  );
}

function landscapeIsEligible(landscape, kingdomCards) {
  return !landscape.requires || kingdomCards.some((card) => card[landscape.requires]);
}

function landscapeIsRequired(landscape, kingdomCards) {
  return Boolean(landscape.requires && kingdomCards.some((card) => card[landscape.requires]));
}

function getRequiredLandscapeTypes(kingdomCards) {
  const requiredTypes = [...new Set(kingdomCards
    .map((card) => Object.entries(LANDSCAPE_REQUIREMENTS)
      .find(([, flag]) => card[flag])?.[0])
    .filter(Boolean))];
  requiredTypes.sort((left, right) => (left === 'Prophecy' ? -1 : 0) - (right === 'Prophecy' ? -1 : 0));
  return requiredTypes;
}

function getRequiredLandscapes(kingdomCards, pool) {
  return getRequiredLandscapeTypes(kingdomCards).map((type) => {
    const landscape = shuffled(pool.filter((candidate) => candidate.type === type))[0];
    if (!landscape) {
      throw new Error(`A ${type} landscape is required by the Kingdom, but none is available in the selected landscape pool.`);
    }
    return landscape;
  });
}

function getExtraCardNeeds(kingdomCards, setupCards = []) {
  const requiredPiles = [];
  const requiredPileNames = new Set();
  const addPile = (name, previewName) => {
    if (requiredPileNames.has(name)) return;
    requiredPileNames.add(name);
    requiredPiles.push({ label: name, previewCard: findExtraCardPreview(previewName) });
  };
  const addLabelOnlyEntry = (name) => {
    if (requiredPileNames.has(name)) return;
    requiredPileNames.add(name);
    requiredPiles.push({ label: name });
  };
  const hasKingdomCard = (name) => kingdomCards.some((card) => card.name === name);
  const requiredStates = new Set();
  const needsSpiritPiles = hasKingdomCard('Exorcist');
  for (const requirement of EXTRA_CARD_REQUIREMENTS) {
    if (kingdomCards.some((card) => requirement.requiredBy.has(card.name))) {
      if (requirement.previewName) addPile(requirement.name, requirement.previewName);
      else addLabelOnlyEntry(requirement.name);
    }
  }
  if (kingdomCards.some((card) => card.isFate)) {
    addLabelOnlyEntry('Boons');
    if (!needsSpiritPiles) addPile("Will-o'-Wisp", "Will-o'-Wisp");
  }
  if (kingdomCards.some((card) => card.isDoom)) {
    addLabelOnlyEntry('Hexes');
    ['Deluded', 'Envious', 'Miserable', 'Twice Miserable'].forEach((name) =>
      requiredStates.add(name)
    );
  }
  if (kingdomCards.some((card) => card.isLootSupplier)) {
    addLabelOnlyEntry('Loot');
  }
  for (const [cardName, heirloomName] of Object.entries(NOCTURNE_HEIRLOOMS)) {
    if (hasKingdomCard(cardName)) {
      addPile(`${cardName} heirloom: ${heirloomName}`, heirloomName);
    }
  }
  if (hasKingdomCard('Vampire')) {
    addPile('Bat', 'Bat');
  }
  if (hasKingdomCard('Leprechaun') || hasKingdomCard('Secret Cave')) {
    addPile('Wish', 'Wish');
  }
  if (!needsSpiritPiles &&
      (hasKingdomCard("Devil's Workshop") || hasKingdomCard('Tormentor'))) {
    addPile('Imp', 'Imp');
  }
  if (needsSpiritPiles) addLabelOnlyEntry('Spirits');
  if (hasKingdomCard('Necromancer')) {
    requiredPiles.push({
      label: 'Zombies',
      hoverDetails: ['Zombie Apprentice', 'Zombie Mason', 'Zombie Spy']
    });
  }
  if (hasKingdomCard('Cemetery') && !needsSpiritPiles) {
    addPile('Ghost', 'Ghost');
  }
  if (hasKingdomCard('Fool')) {
    requiredStates.add('Lost in the Woods');
  }
  if (requiredStates.size) {
    requiredPiles.push({ label: 'States', hoverDetails: [...requiredStates] });
  }
  if (kingdomCards.some((card) => card.setup.includes('horse'))) {
    addPile('Horse pile', 'Horse');
  }
  if (kingdomCards.some((card) => card.setup.includes('exile_mat'))) {
    addPile('Exile mat', 'Exile_mat');
  }
  if (kingdomCards.some((card) => card.typeNames.includes('Traveller'))) {
    addLabelOnlyEntry('Traveller upgrade piles');
  }
  if (kingdomCards.some((card) => card.name === 'Tournament')) {
    addLabelOnlyEntry('Prize cards');
  }
  setupCards.forEach((setupCard) => {
    requiredPiles.push({
      label: `${setupCard.label}: ${setupCard.card.name} · ${setupCard.card.expansion.name}`,
      previewCard: setupCard.card
    });
  });
  return requiredPiles;
}

function getSetupCardRequirements(kingdomCards, landscapes) {
  const requirements = [];
  if (kingdomCards.some((card) => card.name === 'Young Witch')) {
    requirements.push({
      id: 'young-witch-bane',
      label: 'Bane card for Young Witch',
      description: '$2-$3',
      matches: (card) => hasExactCost(card, 2) || hasExactCost(card, 3)
    });
  }
  if (kingdomCards.some((card) => card.name === 'Riverboat')) {
    requirements.push({
      id: 'riverboat-setup',
      label: 'Riverboat setup card',
      description: '$5 non-Duration Action',
      matches: (card) => card.typeNames.includes('Action') &&
        !card.typeNames.includes('Duration') && hasExactCost(card, 5)
    });
  }
  if (landscapes.some((landscape) => landscape.name === 'Way of the Mouse')) {
    requirements.push({
      id: 'way-of-the-mouse',
      label: 'Way of the Mouse card',
      description: '$2 Action',
      matches: (card) => card.typeNames.includes('Action') && hasExactCost(card, 2)
    });
  }
  return requirements;
}

function chooseSetupCards(expansions, kingdomCards, landscapes, previousSetupCards = []) {
  const requirements = getSetupCardRequirements(kingdomCards, landscapes);
  const kingdomNames = new Set(kingdomCards.map((card) => card.name));
  const setupCards = [];
  const candidates = cardsFrom(expansions, false, true)
    .filter((card) => !kingdomNames.has(card.name));
  for (const requirement of requirements) {
    const available = candidates.filter((card) =>
      requirement.matches(card) && !setupCards.some((selected) => selected.card.name === card.name)
    );
    const previous = previousSetupCards.find((setupCard) =>
      setupCard.id === requirement.id &&
      available.some((card) =>
        card.name === setupCard.card.name && card.sourceSetId === setupCard.card.sourceSetId
      )
    );
    const card = previous
      ? available.find((candidate) =>
        candidate.name === previous.card.name &&
        candidate.sourceSetId === previous.card.sourceSetId
      )
      : shuffled(available)[0];
    if (!card) {
      throw new Error(`No unused ${requirement.description} card is available for ${requirement.label}.`);
    }
    setupCards.push({ id: requirement.id, label: requirement.label, card });
  }
  return setupCards;
}

function chooseLandscapes(settings, pickedExpansions, kingdomCards, requiredCosts) {
  const source = landscapePoolMode === 'picked' ? pickedExpansions : settings.enabled;
  const pool = getLandscapePool(source)
    .filter((landscape) => landscapeIsEligible(landscape, kingdomCards));
  const required = getRequiredLandscapes(kingdomCards, pool);
  const includePrerequisites = includePrerequisiteLandscapesInCount.checked;
  const countPool = includePrerequisites
    ? pool
    : pool.filter((landscape) => !landscape.requires);
  const requiredCounted = includePrerequisites ? required : [];
  const requiredTypes = new Set(requiredCounted.map((landscape) => landscape.type));
  const additionalCountPool = countPool.filter((landscape) =>
    !requiredTypes.has(landscape.type)
  );
  const availableCount = requiredCounted.length + additionalCountPool.length;
  if (settings.randomizeLandscapeCount && availableCount < settings.minLandscapeCount) {
    const sourceName = landscapePoolMode === 'picked' ? 'kingdom sets' : 'enabled sets';
    throw new Error(`Only ${availableCount} counted landscapes are available from ${sourceName}; your minimum is ${settings.minLandscapeCount}.`);
  }
  const count = settings.randomizeLandscapeCount
    ? weightedRandomInteger(
      settings.minLandscapeCount,
      settings.maxLandscapeCount,
      probabilityWeights.landscapes
    )
    : Math.min(settings.minLandscapeCount, availableCount);
  const selected = [...requiredCounted];
  const countTarget = Math.min(count, availableCount);
  if (includeLandscapesInCostGuarantees.checked) {
    for (const target of getUnmetCostTargets(kingdomCards, [], requiredCosts)) {
      for (let index = 0; index < target.missing && selected.length < countTarget; index += 1) {
        const landscape = shuffled(additionalCountPool.filter((candidate) =>
          hasExactCost(candidate, target.cost) &&
          !selected.some((chosen) => chosen.name === candidate.name &&
            chosen.expansion.id === candidate.expansion.id)
        ))[0];
        if (landscape) selected.push(landscape);
      }
      if (selected.length >= countTarget) break;
    }
  }
  const selectedKeys = new Set(selected.map((landscape) => `${landscape.expansion.id}:${landscape.name}`));
  const remaining = shuffled(additionalCountPool.filter((landscape) =>
    !selectedKeys.has(`${landscape.expansion.id}:${landscape.name}`)
  )).slice(0, Math.max(0, countTarget - selected.length));
  const extraRequired = includePrerequisites ? [] : required;
  const allSelected = [...selected, ...remaining, ...extraRequired];
  const prophecies = allSelected.filter((landscape) => landscape.type === 'Prophecy');
  const otherLandscapes = shuffled(allSelected.filter((landscape) => landscape.type !== 'Prophecy'));
  return { landscapes: [...prophecies, ...otherLandscapes], pool };
}

function getCardImageUrl(card) {
  const expansion = CARD_ART_EXPANSIONS[card.sourceSetId];
  if (!expansion) return null;
  const filename = card.name.toLowerCase().replace(/['’]/g, '').replace(/ /g, '-');
  return `https://dominion.games/images/cards/art/${expansion}/${filename}.webp`;
}

function getCardPreviewElement() {
  if (cardPreview) return cardPreview;
  cardPreview = document.createElement('div');
  cardPreview.className = 'card-image-preview';
  cardPreview.setAttribute('role', 'tooltip');
  cardPreview.hidden = true;
  document.body.append(cardPreview);
  return cardPreview;
}

function positionCardPreview(target) {
  if (window.matchMedia('(max-width: 600px)').matches) {
    cardPreview.style.left = '12px';
    cardPreview.style.right = '12px';
    cardPreview.style.top = 'auto';
    cardPreview.style.bottom = '12px';
    return;
  }
  cardPreview.style.right = 'auto';
  cardPreview.style.bottom = 'auto';
  const rect = target.getBoundingClientRect();
  const previewRect = cardPreview.getBoundingClientRect();
  const left = rect.right + previewRect.width + 12 <= window.innerWidth
    ? rect.right + 12
    : Math.max(8, rect.left - previewRect.width - 12);
  const top = Math.max(8, Math.min(rect.top, window.innerHeight - previewRect.height - 8));
  cardPreview.style.left = `${left}px`;
  cardPreview.style.top = `${top}px`;
}

function getCardDetails(card) {
  const expansion = CARD_ART_EXPANSIONS[card.sourceSetId];
  if (!expansion) return Promise.resolve(null);
  const dataset = expansion.replace(/-/g, '_');
  let request = cardDetailsRequests.get(dataset);
  if (!request) {
    const url = `${CARD_DETAILS_DATA_BASE_URL}/${dataset}.json`;
    request = fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`Card data request failed (${response.status}).`);
        return response.json();
      })
      .then((cards) => {
        if (!Array.isArray(cards)) throw new Error('Card data response was not a list.');
        return cards;
      })
      .catch((error) => {
        cardDetailsRequests.delete(dataset);
        throw error;
      });
    cardDetailsRequests.set(dataset, request);
  }
  const cardName = card.name.trim().toLowerCase();
  return request.then((cards) =>
    cards.find((entry) =>
      entry && typeof entry.name === 'string' && entry.name.trim().toLowerCase() === cardName
    ) || null
  );
}

function appendCardPreviewMeta(container, label, value) {
  if (value === undefined || value === null || value === '') return;
  const row = document.createElement('div');
  row.className = 'card-preview-meta-row';
  const name = document.createElement('span');
  name.className = 'card-preview-meta-label';
  name.textContent = label;
  const content = document.createElement('span');
  content.className = 'card-preview-meta-value';
  content.textContent = Array.isArray(value) ? value.join(', ') : String(value);
  row.append(name, content);
  container.append(row);
}

function renderCardPreviewDetails(container, card, details, loading = false) {
  const metadata = document.createElement('div');
  metadata.className = 'card-preview-meta';
  appendCardPreviewMeta(metadata, 'Cost', card.type ? formatLandscapeCost(card.cost) : formatCardCost(card.cost));
  appendCardPreviewMeta(metadata, 'Type', card.types || card.type || (details && details.types));
  appendCardPreviewMeta(metadata, 'Set', card.expansion ? card.expansion.name : null);
  if (details) {
    appendCardPreviewMeta(metadata, 'Purpose', details.purpose);
    appendCardPreviewMeta(metadata, 'Pile size', details.quantity);
  }
  container.append(metadata);
  if (loading) return;

  const textHeading = document.createElement('h4');
  textHeading.className = 'card-preview-text-heading';
  textHeading.textContent = 'Card text';
  container.append(textHeading);

  const cardText = document.createElement('p');
  cardText.className = 'card-preview-text';
  cardText.textContent = details && details.instructions
    ? details.instructions
    : 'Card text is not available for this card.';
  container.append(cardText);
}

function showExtraDetailsPreview(target, label, details) {
  cardPreviewSequence += 1;
  const preview = getCardPreviewElement();
  preview.replaceChildren();
  preview.hidden = false;
  const detailsPanel = document.createElement('div');
  detailsPanel.className = 'card-preview-details';
  const title = document.createElement('h3');
  title.className = 'card-preview-title';
  title.textContent = label;
  const names = document.createElement('p');
  names.className = 'card-preview-text';
  names.textContent = details.join('\n');
  detailsPanel.append(title, names);
  preview.append(detailsPanel);
  positionCardPreview(target);
}

function showCardImagePreview(target, card) {
  const sequence = ++cardPreviewSequence;
  const preview = getCardPreviewElement();
  preview.replaceChildren();
  preview.hidden = false;
  const layout = document.createElement('div');
  layout.className = 'card-preview-layout';
  const imagePanel = document.createElement('div');
  imagePanel.className = 'card-preview-image';
  const detailsPanel = document.createElement('div');
  detailsPanel.className = 'card-preview-details';
  const title = document.createElement('h3');
  title.className = 'card-preview-title';
  title.textContent = card.name;
  detailsPanel.append(title);
  renderCardPreviewDetails(detailsPanel, card, null, true);
  const detailsStatus = document.createElement('span');
  detailsStatus.className = 'card-image-preview-status';
  detailsStatus.setAttribute('role', 'status');
  detailsStatus.textContent = navigator.onLine
    ? 'Loading card text…'
    : 'Card text requires an internet connection.';
  detailsPanel.append(detailsStatus);
  layout.append(imagePanel, detailsPanel);
  preview.append(layout);
  positionCardPreview(target);

  const imageUrl = getCardImageUrl(card);
  if (!imageUrl) {
    const imageStatus = document.createElement('span');
    imageStatus.className = 'card-image-preview-status';
    imageStatus.textContent = 'No card art available.';
    imagePanel.append(imageStatus);
  } else if (!navigator.onLine) {
    const imageStatus = document.createElement('span');
    imageStatus.className = 'card-image-preview-status';
    imageStatus.textContent = 'Card art requires an internet connection.';
    imagePanel.append(imageStatus);
  } else {
    const imageStatus = document.createElement('span');
    imageStatus.className = 'card-image-preview-status';
    imageStatus.textContent = 'Loading card art…';
    imagePanel.append(imageStatus);
    const image = document.createElement('img');
    image.alt = `${card.name} card art`;
    image.addEventListener('load', () => {
      if (sequence !== cardPreviewSequence) return;
      imagePanel.replaceChildren(image);
      positionCardPreview(target);
    }, { once: true });
    image.addEventListener('error', () => {
      if (sequence === cardPreviewSequence) imageStatus.textContent = 'Card art could not be loaded.';
    }, { once: true });
    image.src = imageUrl;
  }

  if (!navigator.onLine) return;
  getCardDetails(card).then((details) => {
    if (sequence !== cardPreviewSequence) return;
    const metadata = details && details.types
      ? details.types
      : card.types || card.type;
    const previousMetadata = detailsPanel.querySelector('.card-preview-meta');
    if (previousMetadata) previousMetadata.remove();
    const textHeading = detailsPanel.querySelector('.card-preview-text-heading');
    const previousText = detailsPanel.querySelector('.card-preview-text');
    if (textHeading) textHeading.remove();
    if (previousText) previousText.remove();
    renderCardPreviewDetails(detailsPanel, { ...card, types: metadata }, details);
    detailsStatus.remove();
    positionCardPreview(target);
  }).catch(() => {
    if (sequence !== cardPreviewSequence) return;
    detailsStatus.textContent = 'Card text could not be loaded. Try hovering again.';
  });
}

function hideCardImagePreview() {
  cardPreviewSequence += 1;
  if (cardPreview) cardPreview.hidden = true;
}

function attachCardImagePreview(element, card) {
  element.addEventListener('pointerenter', () => showCardImagePreview(element, card));
  element.addEventListener('pointerleave', hideCardImagePreview);
  element.addEventListener('focus', () => showCardImagePreview(element, card));
  element.addEventListener('blur', hideCardImagePreview);
}

function attachExtraDetailsPreview(element, label, details) {
  element.addEventListener('pointerenter', () => showExtraDetailsPreview(element, label, details));
  element.addEventListener('pointerleave', hideCardImagePreview);
  element.addEventListener('focus', () => showExtraDetailsPreview(element, label, details));
  element.addEventListener('blur', hideCardImagePreview);
}

function createCardElement(card, index) {
  const article = document.createElement('article');
  article.className = 'kingdom-card';
  article.tabIndex = 0;
  article.style.setProperty('--card-color', card.expansion.color);
  article.style.animationDelay = `${Math.min(index * 20, 180)}ms`;
  article.title = `${card.name}\nCost: ${formatCardCost(card.cost)}\nExpansion: ${card.expansion.name}\nTypes: ${card.types || 'None'}`;
  article.setAttribute('aria-label', article.title.replace(/\n/g, '. '));
  attachCardImagePreview(article, card);

  const top = document.createElement('div');
  top.className = 'card-topline';
  const name = document.createElement('strong');
  name.className = 'card-name';
  name.textContent = card.name;
  const cost = document.createElement('span');
  cost.className = 'card-cost';
  cost.textContent = formatCardCost(card.cost);
  cost.setAttribute('aria-label', `Cost ${formatCardCost(card.cost)}`);
  top.append(name, cost);

  const meta = document.createElement('div');
  meta.className = 'card-meta';
  const expansionName = document.createElement('span');
  expansionName.className = 'card-expansion';
  expansionName.textContent = card.expansion.name;
  const types = document.createElement('span');
  types.className = 'card-types';
  types.textContent = card.types;
  const reroll = document.createElement('button');
  reroll.className = 'card-reroll-button';
  reroll.type = 'button';
  reroll.textContent = 'Reroll';
  reroll.setAttribute('aria-label', `Reroll ${card.name}`);
  const isLocked = lockedCardKeys.has(cardBanKey(card.sourceSetId, card.name));
  reroll.disabled = guidedState?.active
    ? !canRerollGuidedCard(card)
    : isLocked;
  reroll.addEventListener('click', () => rerollKingdomCard(card.name));
  const lock = document.createElement('button');
  lock.className = 'card-lock-button';
  lock.type = 'button';
  lock.textContent = isLocked ? 'Unlock' : 'Lock';
  lock.setAttribute('aria-pressed', String(isLocked));
  lock.setAttribute('aria-label', `${isLocked ? 'Unlock' : 'Lock'} ${card.name}`);
  lock.addEventListener('click', () => {
    const key = cardBanKey(card.sourceSetId, card.name);
    if (lockedCardKeys.has(key)) lockedCardKeys.delete(key);
    else lockedCardKeys.add(key);
    renderResults(lastKingdom, lastLandscapes, lastLandscapePool);
    kingdomLibraryStatus.textContent = `${card.name} ${isLocked ? 'unlocked' : 'locked'}.`;
    kingdomLibraryStatus.classList.remove('is-error');
  });
  const ban = document.createElement('button');
  ban.className = 'card-ban-button';
  ban.type = 'button';
  ban.textContent = 'Ban';
  ban.setAttribute('aria-label', `Ban ${card.name}`);
  ban.addEventListener('click', () => {
    if (!window.confirm(`Ban ${card.name} from ${card.expansion.name}?`)) return;
    setCardExcluded(card.sourceSetId, card.name, true);
  });
  meta.append(expansionName, types);
  article.append(top, meta, reroll, lock, ban);
  return article;
}

function formatCardCost(cost) {
  const parts = [];
  if (cost.treasure) parts.push(String(cost.treasure));
  if (cost.debt) parts.push(`${cost.debt}D`);
  if (cost.potion) parts.push('P');
  return parts.join('+') || '0';
}

function createLandscapeControls(landscapes) {
  const controls = document.createElement('div');
  controls.className = 'landscape-management';
  controls.hidden = Boolean(guidedState?.active);
  const label = document.createElement('label');
  label.setAttribute('for', 'landscape-add-select');
  label.textContent = 'Add a landscape';
  const select = document.createElement('select');
  select.id = 'landscape-add-select';
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Choose a landscape';
  select.append(placeholder);
  const selectedKeys = new Set(landscapes.map((landscape) =>
    `${landscape.expansion.id}:${landscape.name}`
  ));
  const selectedRequiredTypes = new Set(landscapes
    .filter((landscape) => landscape.requires)
    .map((landscape) => landscape.type));
  const available = lastLandscapePool.filter((landscape) =>
    !selectedKeys.has(`${landscape.expansion.id}:${landscape.name}`) &&
    landscapeIsEligible(landscape, lastKingdom.cards) &&
    (!landscape.requires || !selectedRequiredTypes.has(landscape.type))
  );
  for (const landscape of available) {
    const option = document.createElement('option');
    option.value = `${landscape.expansion.id}:${landscape.name}`;
    option.textContent = `${landscape.name} · ${landscape.expansion.name} · ${formatLandscapeCost(landscape.cost)}`;
    select.append(option);
  }
  const add = document.createElement('button');
  add.type = 'button';
  add.textContent = 'Add';
  add.disabled = !available.length;
  add.addEventListener('click', () => {
    const landscape = available.find((candidate) =>
      `${candidate.expansion.id}:${candidate.name}` === select.value
    );
    if (!landscape) return;
    renderResults(lastKingdom, [...lastLandscapes, landscape], lastLandscapePool);
  });
  label.append(select);
  controls.append(label, add);
  return controls;
}

function formatLandscapeCost(cost) {
  return cost && Object.keys(cost).length ? formatCardCost(cost) : 'No cost';
}

function prepareGuidedCards() {
  const selectedExpansions = guidedState.mode === 'expansions'
    ? guidedState.expansionPicks
    : null;
  const kingdom = chooseKingdom(
    guidedState.settings,
    guidedState.requiredCosts,
    selectedExpansions,
    guidedState.mode
  );
  const landscapeResult = chooseLandscapes(
    guidedState.settings,
    kingdom.expansions,
    kingdom.cards,
    guidedState.requiredCosts
  );
  updateGuidedDraft(kingdom, landscapeResult, [], [], kingdom.cards);
  guidedState.phase = 'cards';
}

function getGuidedLandscapeKey(landscape) {
  return `${landscape.sourceSetId}:${landscape.name}`;
}

function getGuidedRerollsRemaining() {
  if (guidedState.rerollLimit === 0) return Infinity;
  return Math.max(0, guidedState.rerollLimit - guidedState.rerollsUsed);
}

function isMostRecentGuidedPick(type, value) {
  if (!guidedState.latestRerollOnly) return true;
  const latest = guidedState.lastRevealed;
  if (!latest || latest.type !== type) return false;
  return type === 'card'
    ? latest.cardKey === cardBanKey(value.sourceSetId, value.name)
    : latest.expansionId === value.id;
}

function canRerollGuidedCard(card) {
  return guidedState?.active &&
    guidedState.allowCardRerolls &&
    getGuidedRerollsRemaining() > 0 &&
    !lockedCardKeys.has(cardBanKey(card.sourceSetId, card.name)) &&
    isMostRecentGuidedPick('card', card);
}

function canRerollGuidedExpansion(index) {
  if (!guidedState?.active || guidedState.mode !== 'expansions' ||
      getGuidedRerollsRemaining() <= 0) return false;
  const expansion = guidedState.expansionPicks[index];
  if (!expansion || guidedState.lockedExpansionIds.has(expansion.id)) return false;
  return isMostRecentGuidedPick('expansion', expansion);
}

function buildGuidedQueue(kingdom, landscapes, revealedCards, revealedLandscapes, futureCards) {
  const requiredLandscapes = new Map(landscapes
    .filter((landscape) => landscape.requires)
    .map((landscape) => [landscape.type, landscape]));
  const revealedLandscapeTypes = new Set(revealedLandscapes
    .filter((landscape) => landscape.requires)
    .map((landscape) => landscape.type));
  const queuedLandscapes = new Set(revealedLandscapes.map(getGuidedLandscapeKey));
  const queue = [];
  const urgentLandscapes = [];
  const addRequiredLandscape = (type, toFront = false) => {
    const landscape = requiredLandscapes.get(type);
    if (!landscape || revealedLandscapeTypes.has(type)) return;
    const key = getGuidedLandscapeKey(landscape);
    if (queuedLandscapes.has(key)) return;
    queuedLandscapes.add(key);
    const pick = { type: 'landscape', landscape };
    if (toFront) urgentLandscapes.push(pick);
    else queue.push(pick);
  };
  revealedCards.forEach((card) => {
    if (card.isOmen) addRequiredLandscape('Prophecy', true);
    if (card.isLiaison) addRequiredLandscape('Ally', true);
  });
  queue.push(...urgentLandscapes);
  const revealedNames = new Set(revealedCards.map((card) => card.name));
  const queuedCardNames = new Set();
  for (const card of futureCards) {
    if (revealedNames.has(card.name) || queuedCardNames.has(card.name)) continue;
    const currentCard = kingdom.cards.find((candidate) => candidate.name === card.name);
    if (!currentCard) continue;
    queuedCardNames.add(currentCard.name);
    queue.push({ type: 'card', card: currentCard });
    if (currentCard.isOmen) addRequiredLandscape('Prophecy');
    if (currentCard.isLiaison) addRequiredLandscape('Ally');
  }
  for (const card of kingdom.cards) {
    if (revealedNames.has(card.name) || queuedCardNames.has(card.name)) continue;
    queuedCardNames.add(card.name);
    queue.push({ type: 'card', card });
    if (card.isOmen) addRequiredLandscape('Prophecy');
    if (card.isLiaison) addRequiredLandscape('Ally');
  }
  landscapes.forEach((landscape) => {
    const key = getGuidedLandscapeKey(landscape);
    if (queuedLandscapes.has(key)) return;
    queuedLandscapes.add(key);
    queue.push({ type: 'landscape', landscape });
  });
  return queue;
}

function updateGuidedDraft(kingdom, landscapeResult, revealedCards, revealedLandscapes, futureCards) {
  const requiredTypes = new Set(getRequiredLandscapeTypes(kingdom.cards));
  const poolKeys = new Set(landscapeResult.pool.map(getGuidedLandscapeKey));
  const preservedLandscapes = revealedLandscapes.filter((landscape) =>
    poolKeys.has(getGuidedLandscapeKey(landscape)) &&
    landscapeIsEligible(landscape, kingdom.cards) &&
    (!landscape.requires || requiredTypes.has(landscape.type))
  );
  const preservedRequiredTypes = new Set(preservedLandscapes
    .filter((landscape) => landscape.requires)
    .map((landscape) => landscape.type));
  const preservedLandscapeKeys = getGuidedLandscapeKeySet(preservedLandscapes);
  const landscapes = [
    ...preservedLandscapes,
    ...landscapeResult.landscapes.filter((landscape) =>
      !preservedLandscapeKeys.has(getGuidedLandscapeKey(landscape)) &&
      (!landscape.requires || !preservedRequiredTypes.has(landscape.type))
    )
  ];
  try {
    kingdom.setupCards = chooseSetupCards(
      kingdom.expansions,
      kingdom.cards,
      landscapes,
      kingdom.setupCards || []
    );
  } catch (error) {
    kingdom.setupCards = [];
  }
  guidedState.kingdom = kingdom;
  guidedState.landscapePool = landscapeResult.pool;
  guidedState.landscapes = landscapes;
  guidedState.revealedCards = revealedCards;
  guidedState.revealedLandscapes = preservedLandscapes;
  guidedState.queue = buildGuidedQueue(
    kingdom,
    landscapes,
    revealedCards,
    preservedLandscapes,
    futureCards
  );
  guidedState.cursor = 0;
  if (!guidedState.queue.length) {
    guidedState.active = false;
    guidedState.phase = 'complete';
  }
}

function getGuidedLandscapeKeySet(landscapes) {
  return new Set(landscapes.map(getGuidedLandscapeKey));
}

function renderGuidedControls() {
  if (!guidedState) return null;
  const panel = document.createElement('section');
  panel.className = 'guided-progress';
  panel.setAttribute('aria-label', 'Guided kingdom draw');
  const heading = document.createElement('div');
  heading.className = 'guided-progress-heading';
  const title = document.createElement('strong');
  const detail = document.createElement('span');
  if (guidedState.active && guidedState.phase === 'expansions') {
    title.textContent = 'Choosing expansions';
    detail.textContent =
      `${guidedState.revealedExpansionCount} of ${guidedState.expansionPicks.length} revealed`;
  } else if (guidedState.active) {
    title.textContent = 'Drawing the kingdom';
    detail.textContent =
      `${guidedState.revealedCards.length} cards · ${guidedState.revealedLandscapes.length} landscapes revealed`;
  } else {
    title.textContent = 'Guided draw complete';
    detail.textContent = 'All picks have been revealed.';
  }
  heading.append(title, detail);
  panel.append(heading);
  if (guidedState.active) {
    const remaining = getGuidedRerollsRemaining();
    const budget = document.createElement('p');
    budget.className = 'guided-reroll-status';
    budget.textContent = remaining === Infinity
      ? 'Rerolls: unlimited'
      : `Rerolls remaining: ${remaining}`;
    panel.append(budget);
  }

  if (guidedState.mode === 'expansions' && guidedState.revealedExpansionCount) {
    const list = document.createElement('div');
    list.className = 'guided-expansion-list';
    guidedState.expansionPicks.slice(0, guidedState.revealedExpansionCount).forEach((expansion, index) => {
      const item = document.createElement('div');
      item.className = 'guided-expansion';
      const name = document.createElement('span');
      name.textContent = expansion.name;
      item.append(name);
      if (guidedState.active) {
        const reroll = document.createElement('button');
        reroll.type = 'button';
        reroll.textContent = 'Reroll';
        reroll.setAttribute('aria-label', `Reroll ${expansion.name}`);
        reroll.disabled = !canRerollGuidedExpansion(index);
        reroll.addEventListener('click', () => rerollGuidedExpansion(index));
        item.append(reroll);
      }
      if (guidedState.lockedExpansionIds.has(expansion.id)) {
        const locked = document.createElement('span');
        locked.className = 'guided-lock-label';
        locked.textContent = 'Locked';
        item.append(locked);
      }
      list.append(item);
    });
    panel.append(list);
  }

  const next = document.createElement('button');
  next.className = 'guided-next-button';
  next.type = 'button';
  next.disabled = !guidedState.active;
  if (!guidedState.active) {
    next.textContent = 'Draw complete';
  } else if (guidedState.phase === 'expansions') {
    next.textContent = guidedState.revealedExpansionCount === guidedState.expansionPicks.length
      ? 'Start drawing cards'
      : 'Reveal next expansion';
  } else {
    const upcoming = guidedState.queue[guidedState.cursor];
    next.textContent = upcoming.type === 'landscape'
      ? 'Reveal landscape card'
      : 'Reveal next card';
  }
  next.addEventListener('click', advanceGuidedPick);
  panel.append(next);
  return panel;
}

function rerollGuidedExpansion(index) {
  if (!canRerollGuidedExpansion(index)) return;
  const previous = guidedState.expansionPicks[index];
  const currentIds = new Set(guidedState.expansionPicks
    .filter((_, pickIndex) => pickIndex !== index)
    .map((expansion) => expansion.id));
  const alternatives = shuffled(guidedState.settings.enabled.filter((expansion) =>
    !currentIds.has(expansion.id) &&
    expansion.id !== previous.id
  ));
  let replacement;
  let replacementDraft;
  for (const candidate of alternatives) {
    const proposed = [...guidedState.expansionPicks];
    proposed[index] = candidate;
    const pool = cardsFrom(proposed);
    const represented = new Set(pool.map((card) => card.expansion.id));
    if (pool.length < guidedState.settings.kingdomSize ||
        represented.size !== proposed.length) continue;
    try {
      replacementDraft = guidedState.phase === 'cards'
        ? makeGuidedExpansionReplacement(proposed, previous)
        : null;
      replacement = candidate;
      break;
    } catch (error) {
      continue;
    }
  }
  if (!replacement) {
    resultStatus.textContent = `No other expansion can replace ${previous.name} and still provide the Kingdom cards and required landscapes.`;
    return;
  }
  guidedState.expansionPicks[index] = replacement;
  if (guidedState.phase === 'cards') {
    const cardsFromNewDraft = replacementDraft.kingdom.cards.filter((card) =>
      !replacementDraft.revealedCards.some((revealed) => revealed.name === card.name)
    );
    guidedState.lastRevealed = { type: 'expansion', expansionId: replacement.id };
    guidedState.rerollsUsed += 1;
    updateGuidedDraft(
      replacementDraft.kingdom,
      replacementDraft.landscapeResult,
      replacementDraft.revealedCards,
      guidedState.revealedLandscapes,
      cardsFromNewDraft
    );
    renderGuidedResults();
    return;
  }
  if (guidedState.lockExpansions && guidedState.expansionLockTiming === 'each') {
    guidedState.lockedExpansionIds.add(replacement.id);
  }
  guidedState.lastRevealed = { type: 'expansion', expansionId: replacement.id };
  guidedState.rerollsUsed += 1;
  renderResults(
    { cards: [], expansions: guidedState.expansionPicks.slice(0, guidedState.revealedExpansionCount) },
    [],
    []
  );
}

function makeGuidedExpansionReplacement(proposedExpansions, replacedExpansion) {
  const revealedCards = guidedState.revealedCards.filter((card) =>
    card.expansion.id !== replacedExpansion.id
  );
  const kingdom = chooseKingdom(
    guidedState.settings,
    guidedState.requiredCosts,
    proposedExpansions,
    'expansions'
  );
  const cardPool = cardsFrom(proposedExpansions);
  const usedNames = new Set(revealedCards.map((card) => card.name));
  const cards = [...revealedCards];
  for (const expansion of proposedExpansions) {
    if (cards.some((card) => card.expansion.id === expansion.id)) continue;
    const card = shuffled(cardPool.filter((candidate) =>
      candidate.expansion.id === expansion.id && !usedNames.has(candidate.name)
    ))[0];
    if (!card) throw new Error(`No unique card is available from ${expansion.name}.`);
    cards.push(card);
    usedNames.add(card.name);
  }
  const remainingCards = shuffled([
    ...kingdom.cards,
    ...cardPool
  ].filter((card) => !usedNames.has(card.name)));
  for (const card of remainingCards) {
    if (cards.length >= guidedState.settings.kingdomSize) break;
    cards.push(card);
    usedNames.add(card.name);
  }
  if (cards.length !== guidedState.settings.kingdomSize) {
    throw new Error('The remaining expansions cannot fill the Kingdom.');
  }
  kingdom.cards = ensureKingdomRequirements(
    cards,
    proposedExpansions,
    guidedState.requiredCosts,
    kingdom.typeRequirements
  );
  const landscapeResult = chooseLandscapes(
    guidedState.settings,
    proposedExpansions,
    kingdom.cards,
    guidedState.requiredCosts
  );
  return {
    kingdom,
    landscapeResult,
    revealedCards
  };
}

function renderGuidedResults() {
  if (!guidedState?.kingdom) return;
  renderResults(
    { ...guidedState.kingdom, cards: guidedState.revealedCards },
    guidedState.revealedLandscapes,
    guidedState.landscapePool
  );
}

function advanceGuidedPick() {
  if (!guidedState || !guidedState.active) return;
  validationMessage.textContent = '';
  try {
    if (guidedState.phase === 'expansions') {
      if (guidedState.revealedExpansionCount < guidedState.expansionPicks.length) {
        guidedState.revealedExpansionCount += 1;
        const revealedExpansion = guidedState.expansionPicks[guidedState.revealedExpansionCount - 1];
        guidedState.lastRevealed = {
          type: 'expansion',
          expansionId: revealedExpansion.id
        };
        if (guidedState.lockExpansions && guidedState.expansionLockTiming === 'each') {
          guidedState.lockedExpansionIds.add(revealedExpansion.id);
        }
      }
      if (guidedState.revealedExpansionCount === guidedState.expansionPicks.length) {
        prepareGuidedCards();
        if (guidedState.lockExpansions && guidedState.expansionLockTiming === 'after-all') {
          guidedState.expansionPicks.forEach((expansion) =>
            guidedState.lockedExpansionIds.add(expansion.id)
          );
        }
      }
      renderResults(
        {
          cards: guidedState.revealedCards,
          expansions: guidedState.expansionPicks.slice(0, guidedState.revealedExpansionCount),
          typeRequirements: guidedState.kingdom?.typeRequirements || []
        },
        guidedState.revealedLandscapes,
        guidedState.landscapePool || []
      );
      return;
    }

    const pick = guidedState.queue[guidedState.cursor];
    guidedState.cursor += 1;
    if (pick.type === 'card') {
      guidedState.revealedCards.push(pick.card);
      guidedState.lastRevealed = {
        type: 'card',
        cardKey: cardBanKey(pick.card.sourceSetId, pick.card.name)
      };
      if (guidedState.lockExpansions &&
          guidedState.expansionLockTiming === 'after-first-card') {
        guidedState.expansionPicks.forEach((expansion) =>
          guidedState.lockedExpansionIds.add(expansion.id)
        );
      }
    } else {
      guidedState.revealedLandscapes.push(pick.landscape);
      guidedState.lastRevealed = {
        type: 'landscape',
        landscapeKey: getGuidedLandscapeKey(pick.landscape)
      };
    }
    if (guidedState.cursor === guidedState.queue.length) {
      guidedState.active = false;
      guidedState.phase = 'complete';
      lockedCardKeys.clear();
      renderResults(
        guidedState.kingdom,
        guidedState.revealedLandscapes,
        guidedState.landscapePool
      );
      return;
    }
    renderResults(
      { ...guidedState.kingdom, cards: guidedState.revealedCards },
      guidedState.revealedLandscapes,
      guidedState.landscapePool
    );
  } catch (error) {
    validationMessage.textContent = error.message;
    if (guidedState.phase === 'expansions') {
      renderResults({
        cards: [],
        expansions: guidedState.expansionPicks.slice(0, guidedState.revealedExpansionCount)
      }, [], []);
    }
  }
}

function renderCardSearchResults() {
  if (!lastKingdom || guidedState?.active) {
    cardSearch.hidden = true;
    return;
  }
  cardSearch.hidden = false;
  const query = cardSearchInput.value.trim().toLocaleLowerCase();
  cardSearchResults.replaceChildren();
  if (!query) return;
  const selectedNames = new Set(lastKingdom.cards.map((card) => card.name));
  const matches = cardsFrom(getEnabledExpansions())
    .filter((card) => !selectedNames.has(card.name) &&
      `${card.name} ${card.expansion.name}`.toLocaleLowerCase().includes(query))
    .sort((left, right) => left.name.localeCompare(right.name))
    .slice(0, 15);
  if (!matches.length) {
    const empty = document.createElement('p');
    empty.className = 'card-search-empty';
    empty.textContent = 'No matching available cards.';
    cardSearchResults.append(empty);
    return;
  }
  matches.forEach((card) => {
    const option = document.createElement('div');
    option.className = 'card-search-result';
    const label = document.createElement('span');
    label.textContent = `${card.name} · ${card.expansion.name} · ${formatCardCost(card.cost)}`;
    const add = document.createElement('button');
    add.type = 'button';
    add.textContent = 'Add';
    add.setAttribute('aria-label', `Add ${card.name} to the kingdom`);
    add.addEventListener('click', () => addSearchedCard(card));
    option.append(label, add);
    cardSearchResults.append(option);
  });
}

function addSearchedCard(card) {
  if (!lastKingdom || lastKingdom.cards.some((selected) => selected.name === card.name)) return;
  const expansionsById = new Map(lastKingdom.expansions.map((expansion) => [expansion.id, expansion]));
  if (!expansionsById.has(card.expansion.id)) expansionsById.set(card.expansion.id, card.expansion);
  const kingdom = {
    ...lastKingdom,
    cards: [...lastKingdom.cards, card],
    expansions: [...expansionsById.values()]
  };
  const landscapeSource = landscapePoolMode === 'picked' ? kingdom.expansions : getEnabledExpansions();
  const landscapePool = getLandscapePool(landscapeSource)
    .filter((landscape) => landscapeIsEligible(landscape, kingdom.cards));
  renderResults(kingdom, lastLandscapes, landscapePool);
  kingdomLibraryStatus.textContent = `${card.name} added to the Kingdom.`;
  kingdomLibraryStatus.classList.remove('is-error');
  renderCardSearchResults();
}

function renderResults(kingdom, landscapes, landscapePool = lastLandscapePool) {
  landscapes = landscapes.filter((landscape) =>
    landscapeIsEligible(landscape, kingdom.cards)
  );
  let setupError = '';
  try {
    kingdom.setupCards = chooseSetupCards(
      kingdom.expansions,
      kingdom.cards,
      landscapes,
      kingdom.setupCards || []
    );
  } catch (error) {
    kingdom.setupCards = [];
    setupError = error.message;
  }
  if (!landscapePool.length) landscapePool = getLandscapePool(kingdom.expansions);
  landscapePool = landscapePool.filter((landscape) =>
    landscapeIsEligible(landscape, kingdom.cards)
  );
  const requiredLandscapeTypes = getRequiredLandscapeTypes(kingdom.cards);
  const unavailableRequiredLandscapeTypes = requiredLandscapeTypes.filter((type) =>
    !landscapePool.some((landscape) => landscape.type === type)
  );
  const requiredLandscapes = requiredLandscapeTypes
    .filter((type) => !unavailableRequiredLandscapeTypes.includes(type))
    .map((type) =>
      landscapes.find((landscape) => landscape.type === type) ||
      (guidedState?.active ? null : shuffled(landscapePool.filter((landscape) => landscape.type === type))[0])
    )
    .filter(Boolean);
  const requiredLandscapeTypeSet = new Set(requiredLandscapeTypes);
  landscapes = [
    ...requiredLandscapes.filter((landscape) => landscape.type === 'Prophecy'),
    ...requiredLandscapes.filter((landscape) => landscape.type !== 'Prophecy'),
    ...landscapes.filter((landscape) => !requiredLandscapeTypeSet.has(landscape.type))
  ];
  lastKingdom = kingdom;
  lastLandscapes = landscapes;
  lastLandscapePool = landscapePool;
  const countedLandscapes = landscapes.filter((landscape) =>
    includePrerequisiteLandscapesInCount.checked || !landscape.requires
  );
  const extraLandscapes = landscapes.filter((landscape) =>
    !includePrerequisiteLandscapesInCount.checked && landscape.requires
  );
  const grid = document.createElement('div');
  grid.className = 'kingdom-grid';
  grid.setAttribute('aria-label', 'Kingdom cards');
  const expansionOrder = new Map(kingdom.expansions.map((expansion, index) => [expansion.id, index]));
  const sortedCards = [...kingdom.cards];
  if (guidedState?.active) {
    sortedCards.sort((a, b) => kingdom.cards.indexOf(a) - kingdom.cards.indexOf(b));
  } else if (kingdomSortMode === 'expansion') {
    sortedCards.sort((a, b) =>
      expansionOrder.get(a.expansion.id) - expansionOrder.get(b.expansion.id) ||
      a.name.localeCompare(b.name)
    );
  } else if (kingdomSortMode === 'alphabetical') {
    sortedCards.sort((a, b) => a.name.localeCompare(b.name));
  } else if (kingdomSortMode === 'cost') {
    sortedCards.sort((a, b) => {
      const left = a.cost || {};
      const right = b.cost || {};
      return (left.treasure || 0) - (right.treasure || 0) ||
        (left.debt || 0) - (right.debt || 0) ||
        (left.potion || 0) - (right.potion || 0) ||
        a.name.localeCompare(b.name);
    });
  }
  sortedCards.forEach((card, index) => grid.append(createCardElement(card, index)));

  const landscapesSection = document.createElement('section');
  landscapesSection.className = 'landscape-results';
  const heading = document.createElement('div');
  heading.className = 'landscape-results-heading';
  const title = document.createElement('h3');
  title.textContent = 'Landscapes';
  const source = document.createElement('span');
  source.textContent = `${countedLandscapes.length} counted · ${landscapePoolMode === 'picked' ? 'kingdom sets' : 'all enabled sets'}`;
  heading.append(title, source);
  landscapesSection.append(heading, createLandscapeControls(landscapes));

  if (countedLandscapes.length) {
    const list = document.createElement('div');
    list.className = 'landscape-list';
    for (const landscape of countedLandscapes) {
      const card = document.createElement('div');
      card.className = 'landscape-card';
      attachCardImagePreview(card, landscape);
      const name = document.createElement('strong');
      name.textContent = landscape.name;
      const meta = document.createElement('span');
      meta.textContent = `${landscape.type} · ${landscape.expansion.name}`;
      const cost = document.createElement('span');
      cost.className = 'landscape-cost';
      cost.textContent = `Cost ${formatLandscapeCost(landscape.cost)}`;
      const remove = document.createElement('button');
      remove.className = 'landscape-remove-button';
      remove.type = 'button';
      remove.textContent = 'Remove';
      remove.hidden = Boolean(guidedState?.active);
      const required = landscapeIsRequired(landscape, kingdom.cards);
      remove.setAttribute('aria-label', required
        ? `${landscape.name} is required by this Kingdom`
        : `Remove ${landscape.name} landscape`);
      remove.title = required ? 'Required by this Kingdom' : '';
      remove.disabled = required;
      remove.addEventListener('click', () => {
        const key = `${landscape.expansion.id}:${landscape.name}`;
        const index = lastLandscapes.findIndex((item) =>
          `${item.expansion.id}:${item.name}` === key
        );
        if (index === -1) return;
        const updated = [...lastLandscapes];
        updated.splice(index, 1);
        renderResults(lastKingdom, updated, lastLandscapePool);
      });
      const ban = document.createElement('button');
      ban.className = 'landscape-ban-button';
      ban.type = 'button';
      ban.textContent = 'X';
      ban.hidden = Boolean(guidedState?.active);
      ban.setAttribute('aria-label', `Ban ${landscape.name} landscape`);
      ban.addEventListener('click', () => {
        if (!window.confirm(`Ban ${landscape.name} from ${landscape.expansion.name}?`)) return;
        setLandscapeExcluded(landscape.sourceSetId, landscape.name, true);
      });
      card.append(name, meta, cost, remove, ban);
      list.append(card);
    }
    landscapesSection.append(list);
  } else {
    const none = document.createElement('div');
    none.className = 'no-landscapes';
    none.textContent = 'No landscapes this time.';
    landscapesSection.append(none);
  }

  const extraSection = document.createElement('section');
  extraSection.className = 'extra-results';
  const extraHeading = document.createElement('h3');
  extraHeading.className = 'extra-results-heading';
  extraHeading.textContent = 'Extra cards & setup';
  const extraItems = [
    ...getExtraCardNeeds(kingdom.cards, kingdom.setupCards),
    ...extraLandscapes.map((landscape) => ({
      label: `${landscape.type}: ${landscape.name} · ${landscape.expansion.name}`,
      previewCard: landscape
    }))
  ];
  if (extraItems.length) {
    const list = document.createElement('ul');
    list.className = 'extra-results-list';
    extraItems.forEach((item) => {
      const entry = document.createElement('li');
      entry.textContent = item.label;
      if (item.previewCard) {
        entry.tabIndex = 0;
        attachCardImagePreview(entry, item.previewCard);
      } else if (item.hoverDetails) {
        entry.tabIndex = 0;
        entry.setAttribute('aria-label', `${item.label}: ${item.hoverDetails.join(', ')}`);
        attachExtraDetailsPreview(entry, item.label, item.hoverDetails);
      }
      list.append(entry);
    });
    extraSection.append(extraHeading, list);
  } else {
    const empty = document.createElement('p');
    empty.className = 'extra-results-empty';
    empty.textContent = 'No extra cards or setup required.';
    extraSection.append(extraHeading, empty);
  }

  const unmetCosts = getUnmetCostTargets(kingdom.cards, landscapes);
  const typeRequirements = kingdom.typeRequirements ||
    getRequiredTypeTargets(null, kingdom.cards.length);
  const unmetTypes = getUnmetTypeTargets(kingdom.cards, typeRequirements);
  const unmetMessages = guidedState?.active ? [] : [
    ...(setupError ? [`Setup requirement: ${setupError}`] : []),
    ...unavailableRequiredLandscapeTypes.map((type) =>
      `No unbanned ${type} landscape is available`
    ),
    ...unmetCosts.map((target) =>
      `Exact $${target.cost}: need ${target.count}, found ${target.count - target.missing}`
    ),
    ...unmetTypes.map((target) => {
      if (target.missing > 0) {
        return `${target.label}: need ${target.count}, found ${target.found}`;
      }
      return `${target.label}: max ${target.max}, found ${target.found}`;
    })
  ];
  resultStatus.textContent = unmetMessages.length
    ? `Could not meet guarantees: ${unmetMessages.join('; ')}.`
    : '';
  const guidedControls = renderGuidedControls();
  resultContent.replaceChildren(...[guidedControls, grid, landscapesSection, extraSection].filter(Boolean));
  updateKingdomSizeLabels(
    guidedState?.active ? guidedState.settings.kingdomSize : kingdom.cards.length
  );
  resultCount.textContent = guidedState?.active && guidedState.phase === 'expansions'
    ? `${guidedState.revealedExpansionCount} OF ${guidedState.expansionPicks.length} EXPANSIONS`
    : guidedState?.active
      ? `${guidedState.revealedCards.length} OF ${guidedState.kingdom.cards.length} CARDS`
      : `${kingdom.cards.length} CARDS · ${kingdom.expansions.length} EXPANSION${kingdom.expansions.length === 1 ? '' : 'S'}`;
  renderCardSearchResults();
  saveKingdomButton.disabled = false;
  exportKingdomButton.disabled = false;
  rerollUnlockedButton.disabled = guidedState?.active
    ? !guidedState.allowCardRerolls ||
      getGuidedRerollsRemaining() === 0 ||
      !guidedState.revealedCards.some(canRerollGuidedCard)
    : false;
  refreshGuidedSettingsControls();
}

function rerollKingdomCard(cardName) {
  if (guidedState?.active) return rerollGuidedCard(cardName);
  if (!lastKingdom) return false;
  const cardIndex = lastKingdom.cards.findIndex((card) => card.name === cardName);
  if (cardIndex === -1) return false;
  const currentCard = lastKingdom.cards[cardIndex];
  if (lockedCardKeys.has(cardBanKey(currentCard.sourceSetId, currentCard.name))) {
    resultStatus.textContent = `${cardName} is locked. Unlock it before rerolling.`;
    return false;
  }
  const { alternatives, targets } = getCardRerollOptions(
    lastKingdom,
    cardName,
    lastLandscapes,
    getRequiredCostTargets()
  );
  if (!alternatives.length) {
    resultStatus.textContent = `No other card can replace ${cardName} without reducing currently satisfied guarantees.`;
    return false;
  }
  const bestCoverage = Math.max(...alternatives.map((option) => option.coverage));
  const bestAlternatives = alternatives.filter((option) => option.coverage === bestCoverage);
  const replacement = shuffled(bestAlternatives)[0];
  renderResults(
    { ...lastKingdom, cards: replacement.cards },
    replacement.landscapes,
    replacement.landscapePool
  );
  return true;
}

function getCardRerollOptions(kingdom, cardName, landscapes, requiredCosts) {
  const cardIndex = kingdom.cards.findIndex((card) => card.name === cardName);
  if (cardIndex === -1) return { alternatives: [], targets: requiredCosts };
  const currentCards = kingdom.cards;
  const previouslyCovered = requiredCosts.filter((target) =>
    costIsCovered(target, currentCards, landscapes)
  );
  const typeRequirements = kingdom.typeRequirements ||
    getRequiredTypeTargets(null, currentCards.length);
  const previouslyCoveredTypes = typeRequirements.filter((target) => {
    const count = currentCards.filter(target.matches).length;
    return count >= target.count && count <= target.max;
  });
  const selectedExpansionIds = new Set(kingdom.expansions.map((expansion) => expansion.id));
  const alternatives = cardsFrom(kingdom.expansions)
    .filter((candidate) => candidate.name !== cardName &&
      !currentCards.some((card, index) => index !== cardIndex && card.name === candidate.name))
    .map((candidate) => {
      const cards = [...currentCards];
      cards[cardIndex] = candidate;
      const representedExpansions = new Set(cards.map((card) => card.expansion.id));
      if ([...selectedExpansionIds].some((id) => !representedExpansions.has(id)) ||
          !previouslyCovered.every((target) => costIsCovered(target, cards, landscapes)) ||
          !previouslyCoveredTypes.every((target) =>
            cards.filter(target.matches).length >= target.count &&
            cards.filter(target.matches).length <= target.max
          )) {
        return null;
      }
      const landscapeSource = landscapePoolMode === 'picked'
        ? kingdom.expansions
        : getEnabledExpansions();
      const landscapePool = getLandscapePool(landscapeSource)
        .filter((landscape) => landscapeIsEligible(landscape, cards));
      const requiredLandscapeTypes = getRequiredLandscapeTypes(cards);
      if (requiredLandscapeTypes.some((type) =>
        !landscapePool.some((landscape) => landscape.type === type)
      )) return null;
      const requiredLandscapes = getRequiredLandscapes(cards, landscapePool);
      const requiredTypeSet = new Set(requiredLandscapes.map((landscape) => landscape.type));
      const compatibleLandscapes = landscapes.filter((landscape) =>
        landscapeIsEligible(landscape, cards) && !requiredTypeSet.has(landscape.type)
      );
      const currentRequiredLandscapes = landscapes.filter((landscape) =>
        requiredTypeSet.has(landscape.type) && landscapeIsEligible(landscape, cards)
      );
      const selectedRequiredLandscapes = requiredLandscapes.map((required) =>
        currentRequiredLandscapes.find((landscape) => landscape.type === required.type) || required
      );
      const updatedLandscapes = [
        ...selectedRequiredLandscapes.filter((landscape) => landscape.type === 'Prophecy'),
        ...shuffled(selectedRequiredLandscapes.filter((landscape) => landscape.type !== 'Prophecy')),
        ...compatibleLandscapes
      ];
      const coverage = requiredCosts.filter((target) =>
        costIsCovered(target, cards, landscapes)
      ).length;
      return { candidate, cards, coverage, landscapes: updatedLandscapes, landscapePool };
    })
    .filter((option) => option !== null);
  return { alternatives, targets: requiredCosts };
}

function rerollGuidedCard(cardName, options = {}) {
  const card = guidedState.kingdom.cards.find((candidate) => candidate.name === cardName);
  if (!card) return false;
  const isBanReplacement = options.isBanReplacement === true;
  if (!isBanReplacement && !canRerollGuidedCard(card)) {
    resultStatus.textContent = lockedCardKeys.has(cardBanKey(card.sourceSetId, card.name))
      ? `${cardName} is locked. Unlock it before rerolling.`
      : getGuidedRerollsRemaining() === 0
        ? 'No guided rerolls remain.'
        : 'Only the most recently revealed card can be rerolled.';
    return false;
  }
  const { alternatives } = getCardRerollOptions(
    guidedState.kingdom,
    cardName,
    guidedState.landscapes,
    guidedState.requiredCosts
  );
  if (!alternatives.length) {
    resultStatus.textContent = `No other card can replace ${cardName} without reducing currently satisfied guarantees.`;
    return false;
  }
  const bestCoverage = Math.max(...alternatives.map((option) => option.coverage));
  const replacement = shuffled(alternatives.filter((option) => option.coverage === bestCoverage))[0];
  const revealedCards = [...guidedState.revealedCards];
  const revealedIndex = revealedCards.findIndex((revealed) => revealed.name === cardName);
  if (revealedIndex === -1) return false;
  revealedCards[revealedIndex] = replacement.candidate;
  const futureCards = guidedState.queue.slice(guidedState.cursor)
    .filter((pick) => pick.type === 'card')
    .map((pick) => pick.card);
  const kingdom = { ...guidedState.kingdom, cards: replacement.cards };
  updateGuidedDraft(
    kingdom,
    { landscapes: replacement.landscapes, pool: replacement.landscapePool },
    revealedCards,
    guidedState.revealedLandscapes,
    futureCards
  );
  if (!isBanReplacement) guidedState.rerollsUsed += 1;
  guidedState.lastRevealed = {
    type: 'card',
    cardKey: cardBanKey(replacement.candidate.sourceSetId, replacement.candidate.name)
  };
  renderGuidedResults();
  kingdomLibraryStatus.textContent = isBanReplacement
    ? `${cardName} was banned and replaced with ${replacement.candidate.name}.`
    : `${cardName} rerolled to ${replacement.candidate.name}.`;
  kingdomLibraryStatus.classList.remove('is-error');
  return true;
}

function replaceBannedGuidedCard(cardName) {
  const removedCard = guidedState.kingdom.cards.find((card) => card.name === cardName);
  if (removedCard) {
    lockedCardKeys.delete(cardBanKey(removedCard.sourceSetId, cardName));
  }
  if (rerollGuidedCard(cardName, { isBanReplacement: true })) return;
  if (!removedCard) return;
  const kingdom = {
    ...guidedState.kingdom,
    cards: guidedState.kingdom.cards.filter((card) => card.name !== cardName)
  };
  const revealedCards = guidedState.revealedCards.filter((card) => card.name !== cardName);
  const futureCards = guidedState.queue.slice(guidedState.cursor)
    .filter((pick) => pick.type === 'card')
    .map((pick) => pick.card);
  const requiredTypes = new Set(getRequiredLandscapeTypes(kingdom.cards));
  const landscapes = guidedState.landscapes.filter((landscape) =>
    !landscape.requires || requiredTypes.has(landscape.type)
  );
  updateGuidedDraft(
    kingdom,
    { landscapes, pool: guidedState.landscapePool },
    revealedCards,
    guidedState.revealedLandscapes,
    futureCards
  );
  renderGuidedResults();
  resultStatus.textContent = '';
  kingdomLibraryStatus.textContent = `${cardName} was banned and removed; no replacement could meet the current guarantees.`;
  kingdomLibraryStatus.classList.add('is-error');
}

function rerollUnlockedCards() {
  if (guidedState?.active) {
    rerollGuidedUnlockedCards();
    return;
  }
  if (!lastKingdom) return;
  const names = shuffled(lastKingdom.cards
    .filter((card) => !lockedCardKeys.has(cardBanKey(card.sourceSetId, card.name)))
    .map((card) => card.name));
  if (!names.length) {
    kingdomLibraryStatus.textContent = 'All Kingdom cards are locked.';
    return;
  }
  let rerolled = 0;
  for (const name of names) {
    if (rerollKingdomCard(name)) rerolled += 1;
  }
  kingdomLibraryStatus.textContent = rerolled === names.length
    ? `Rerolled ${rerolled} unlocked card${rerolled === 1 ? '' : 's'}.`
    : `Rerolled ${rerolled} of ${names.length} unlocked cards; some could not be changed without reducing guarantees.`;
}

function rerollGuidedUnlockedCards() {
  if (!guidedState?.active || !guidedState.allowCardRerolls) return;
  const names = shuffled(guidedState.revealedCards
    .filter((card) => canRerollGuidedCard(card))
    .map((card) => card.name));
  if (!names.length) {
    kingdomLibraryStatus.textContent = getGuidedRerollsRemaining() === 0
      ? 'No guided rerolls remain.'
      : 'No revealed unlocked cards can be rerolled right now.';
    return;
  }
  let rerolled = 0;
  for (const name of names) {
    if (getGuidedRerollsRemaining() === 0) break;
    if (rerollGuidedCard(name)) rerolled += 1;
  }
  kingdomLibraryStatus.textContent =
    `Rerolled ${rerolled} revealed card${rerolled === 1 ? '' : 's'}; ` +
    `${getGuidedRerollsRemaining() === Infinity ? 'unlimited' : getGuidedRerollsRemaining()} rerolls remain.`;
}

function generateKingdom() {
  validationMessage.textContent = '';
  kingdomLibraryStatus.textContent = '';
  kingdomLibraryStatus.classList.remove('is-error');
  guidedState = null;
  refreshGuidedSettingsControls();
  try {
    const settings = getSettings();
    if (settings.error) {
      validationMessage.textContent = settings.error;
      return;
    }
    const requiredCosts = getRequiredCostTargets();
    if (guidedDrawToggle.checked) {
      const rerollLimit = Number(guidedRerollLimit.value);
      if (!guidedRerollLimit.value.trim() ||
          !Number.isSafeInteger(rerollLimit) || rerollLimit < 0) {
        validationMessage.textContent = 'The guided reroll limit must be a whole number of 0 or more.';
        return;
      }
      lockedCardKeys.clear();
      const mode = randomizationMode;
      const guided = {
        active: true,
        mode,
        settings,
        requiredCosts,
        allowCardRerolls: guidedCardRerolls.checked,
        rerollLimit,
        rerollsUsed: 0,
        lockExpansions: guidedLockExpansions.checked,
        expansionLockTiming: guidedExpansionLockTiming.value,
        latestRerollOnly: guidedLatestRerollOnly.checked,
        lockedExpansionIds: new Set(),
        lastRevealed: null,
        phase: mode === 'expansions' ? 'expansions' : 'cards',
        revealedExpansionCount: 0,
        expansionPicks: [],
        revealedCards: [],
        revealedLandscapes: [],
        landscapes: [],
        queue: [],
        cursor: 0,
        kingdom: null,
        landscapePool: []
      };
      if (mode === 'expansions') {
        const expansionCount = weightedRandomInteger(
          settings.minKingdomExpansions,
          Math.min(settings.maxKingdomExpansions, settings.kingdomSize),
          probabilityWeights.expansions
        );
        guided.expansionPicks = chooseExpansions(
          settings.enabled,
          expansionCount,
          settings.kingdomSize
        );
      }
      guidedState = guided;
      if (mode === 'cards') prepareGuidedCards();
      renderResults(
        {
          cards: guided.revealedCards,
          expansions: mode === 'expansions' ? [] : guided.kingdom.expansions,
          typeRequirements: guided.kingdom?.typeRequirements || []
        },
        guided.revealedLandscapes,
        guided.landscapePool
      );
      return;
    }
    const kingdom = chooseKingdom(settings, requiredCosts);
    const landscapeResult = chooseLandscapes(
      settings,
      kingdom.expansions,
      kingdom.cards,
      requiredCosts
    );
    kingdom.setupCards = chooseSetupCards(
      kingdom.expansions,
      kingdom.cards,
      landscapeResult.landscapes
    );
    lockedCardKeys.clear();
    renderResults(kingdom, landscapeResult.landscapes, landscapeResult.pool);
  } catch (error) {
    validationMessage.textContent = error.message;
  }
}

function normalizeLegacyExpansionIds(savedIds) {
  const legacyIds = new Set(savedIds.map((id) => id === 'base' ? 'base-set' : id));
  const normalizedIds = [];
  const editionSelections = {};
  const knownSourceIds = new Set(sourceExpansions.map((expansion) => expansion.id));

  if (savedIds.some((id) => typeof id !== 'string' ||
        (!knownSourceIds.has(id) && id !== 'base' &&
          !Object.prototype.hasOwnProperty.call(LEGACY_COMBINED_EDITION_IDS, id)))) {
    throw new Error('Saved preset contains an unknown expansion.');
  }

  const legacyCombinedIds = [...legacyIds].filter((id) =>
    Object.prototype.hasOwnProperty.call(LEGACY_COMBINED_EDITION_IDS, id)
  );
  legacyCombinedIds.forEach((id) => legacyIds.delete(id));
  for (const family of EDITION_FAMILIES) {
    const familySourceIds = new Set(family.editions.flatMap((edition) => edition.setIds));
    const selectedIds = [...legacyIds].filter((id) => familySourceIds.has(id));
    if (!selectedIds.length) continue;
    normalizedIds.push(family.id);
    const firstId = family.editions[0].setIds[0];
    const secondId = family.editions[1].setIds[0];
    const updatePackId = family.editions[2].setIds[1];
    if (selectedIds.includes(updatePackId)) editionSelections[family.id] = 'first-updatepack';
    else if (selectedIds.includes(secondId)) editionSelections[family.id] = 'second';
    else editionSelections[family.id] = 'first';
    legacyIds.delete(firstId);
    legacyIds.delete(secondId);
    legacyIds.delete(updatePackId);
  }

  if (legacyCombinedIds.length) {
    const legacyEdition = legacyCombinedIds.includes('guildscornucopia-2-add')
      ? 'first-updatepack'
      : legacyCombinedIds.includes('guildscornucopia-2') ? 'second' : 'first';
    for (const id of ['guilds', 'cornucopia']) {
      if (!normalizedIds.includes(id)) normalizedIds.push(id);
      editionSelections[id] = legacyEdition;
    }
  }
  normalizedIds.push(...[...legacyIds].filter((id) => expansions.some((expansion) => expansion.id === id)));
  return { expansionIds: normalizedIds, editionSelections };
}

function normalizePresetExpansionSettings(settings) {
  if (settings.editionSelections === undefined) {
    return normalizeLegacyExpansionIds(settings.expansionIds);
  }

  const expansionIds = settings.expansionIds.map((id) => id === 'base' ? 'base-set' : id);
  if (!settings.editionSelections || typeof settings.editionSelections !== 'object' ||
      Array.isArray(settings.editionSelections)) {
    return { expansionIds, editionSelections: settings.editionSelections };
  }
  const editionSelections = { ...settings.editionSelections };
  if (expansionIds.includes('guildscornucopia') ||
      Object.prototype.hasOwnProperty.call(editionSelections, 'guildscornucopia')) {
    const legacyEdition = editionSelections.guildscornucopia;
    const hasLegacyExpansion = expansionIds.includes('guildscornucopia');
    const normalizedIds = expansionIds.filter((id) => id !== 'guildscornucopia');
    if (hasLegacyExpansion) {
      for (const id of ['guilds', 'cornucopia']) {
        if (!normalizedIds.includes(id)) normalizedIds.push(id);
      }
    }
    delete editionSelections.guildscornucopia;
    if (legacyEdition !== undefined) {
      editionSelections.guilds = legacyEdition;
      editionSelections.cornucopia = legacyEdition;
    }
    return { expansionIds: normalizedIds, editionSelections };
  }
  return { expansionIds, editionSelections };
}

function normalizePresetWeights(weights, presetName) {
  const normalized = { kingdomSize: {}, expansions: {}, landscapes: {} };
  if (weights === undefined) return normalized;
  if (!weights || typeof weights !== 'object' || Array.isArray(weights)) {
    throw new Error(`Saved preset "${presetName}" has invalid advanced odds.`);
  }
  for (const key of Object.keys(normalized)) {
    const values = weights[key] || {};
    if (!values || typeof values !== 'object' || Array.isArray(values) ||
        Object.entries(values).some(([value, weight]) =>
          !/^\d+$/.test(value) || !Number.isInteger(weight) || weight < 0 || weight > 100
        )) {
      throw new Error(`Saved preset "${presetName}" has invalid advanced odds.`);
    }
    normalized[key] = { ...values };
  }
  return normalized;
}

function readPresets() {
  const storedValue = localStorage.getItem(PRESET_STORAGE_KEY);
  if (storedValue === null) return [];

  let parsed;
  try {
    parsed = JSON.parse(storedValue);
  } catch (error) {
    throw new Error(`Saved presets could not be parsed: ${error.message}`);
  }
  if (!Array.isArray(parsed)) throw new Error('Saved presets have an invalid format.');

  const expansionIds = new Set(expansions.map((expansion) => expansion.id));
  const sourceExpansionIds = new Set(sourceExpansions.map((expansion) => expansion.id));
  const names = new Set();
  return parsed.map((preset, index) => {
    if (!preset || typeof preset !== 'object' || typeof preset.name !== 'string' || !preset.name.trim()) {
      throw new Error(`Saved preset ${index + 1} has an invalid name.`);
    }
    const name = preset.name.trim();
    const normalizedName = name.toLocaleLowerCase();
    if (names.has(normalizedName)) throw new Error(`Saved presets contain duplicate names: ${name}.`);
    names.add(normalizedName);

    const settings = preset.settings;
    if (!settings || typeof settings !== 'object' || !Array.isArray(settings.expansionIds)) {
      throw new Error(`Saved preset "${name}" has invalid settings.`);
    }
    const normalizedSettings = normalizePresetExpansionSettings(settings);
    const normalizedExpansionIds = normalizedSettings.expansionIds;
    const editionSelections = normalizedSettings.editionSelections;
    const kingdomSize = settings.kingdomSize === undefined ? DEFAULT_KINGDOM_SIZE : settings.kingdomSize;
    const randomizeSize = settings.randomizeKingdomSize === undefined ? false : settings.randomizeKingdomSize;
    const randomizeExpansionCount = settings.randomizeExpansions === undefined ? true : settings.randomizeExpansions;
    const randomizeLandscapeCount = settings.randomizeLandscapes === undefined ? true : settings.randomizeLandscapes;
    const minCards = settings.minKingdomSize === undefined ? kingdomSize : settings.minKingdomSize;
    const maxCards = settings.maxKingdomSize === undefined ? kingdomSize : settings.maxKingdomSize;
    const fixedExpansionCountSetting = settings.expansionCount === undefined
      ? DEFAULT_EXPANSION_COUNT
      : settings.expansionCount;
    const fixedLandscapeCountSetting = settings.landscapeCount === undefined
      ? DEFAULT_LANDSCAPE_COUNT
      : settings.landscapeCount;
    const expansionSortMode = settings.expansionSort === undefined ? 'alphabetical' : settings.expansionSort;
    const kingdomSortSetting = settings.kingdomSort === undefined ? 'expansion' : settings.kingdomSort;
    const ownedIds = settings.ownedExpansionIds === undefined ? [] : settings.ownedExpansionIds;
    const hideUnownedSetting = settings.hideUnowned === undefined ? false : settings.hideUnowned;
    const standardCostGuaranteesSetting = settings.standardCostGuarantees === undefined
      ? false
      : settings.standardCostGuarantees;
    const includeLandscapesInCostGuaranteesSetting =
      settings.includeLandscapesInCostGuarantees === undefined
        ? false
        : settings.includeLandscapesInCostGuarantees;
    const includePrerequisiteLandscapesInCountSetting =
      settings.includePrerequisiteLandscapesInCount === undefined
        ? false
        : settings.includePrerequisiteLandscapesInCount;
    const customCostTargetsSetting = settings.customCostTargets === undefined
      ? []
      : settings.customCostTargets;
    const normalizedCostTargets = Array.isArray(customCostTargetsSetting)
      ? customCostTargetsSetting.map((target) =>
        Number.isSafeInteger(target) ? { cost: target, count: 1 } : target
      )
      : customCostTargetsSetting;
    const excludedTypesSetting = settings.excludedCardTypes === undefined ? [] : settings.excludedCardTypes;
    const minimumTypesSetting = settings.minimumCardTypes === undefined ? {} : settings.minimumCardTypes;
    const maximumTypesSetting = settings.maximumCardTypes === undefined ? {} : settings.maximumCardTypes;
    const conditionalTypesSetting = settings.conditionalCardTypes === undefined ? {} : settings.conditionalCardTypes;
    const specialGuaranteesSetting = settings.specialCardGuarantees === undefined
      ? {}
      : settings.specialCardGuarantees;
    const getTypeCountSetting = (counts, type, fallback) =>
      counts && typeof counts === 'object' && !Array.isArray(counts) && counts[type] !== undefined
        ? counts[type]
        : fallback;
    const isValidTypeCounts = (counts, allowAboveTotal = false, allowUnlimited = false) =>
      counts && typeof counts === 'object' && !Array.isArray(counts) &&
      Object.entries(counts).every(([type, count]) =>
        CARD_TYPE_FLAGS.some(([, knownType]) => knownType === type) &&
        ((allowUnlimited && count === null) ||
          (Number.isSafeInteger(count) && count >= 0 &&
            (allowAboveTotal || count <= cardsFrom(sourceExpansions, true).length)))
      );
    const isValidSpecialGuarantees = specialGuaranteesSetting &&
      typeof specialGuaranteesSetting === 'object' && !Array.isArray(specialGuaranteesSetting) &&
      Object.entries(specialGuaranteesSetting).every(([id, enabled]) =>
        SPECIAL_CARD_GUARANTEES.some((guarantee) => guarantee.id === id) &&
        typeof enabled === 'boolean'
      );
    const typeNames = CARD_TYPE_FLAGS.map(([, type]) => type);
    const normalizedMinimumTypes = Object.fromEntries(typeNames.map((type) =>
      [type, getTypeCountSetting(minimumTypesSetting, type, 0)]
    ));
    const normalizedMaximumTypes = Object.fromEntries(typeNames.map((type) =>
      [type, getTypeCountSetting(maximumTypesSetting, type, null) ?? Infinity]
    ));
    const normalizedConditionalTypes = Object.fromEntries(typeNames.map((type) =>
      [type, getTypeCountSetting(conditionalTypesSetting, type, 0)]
    ));
    const normalizedWeights = normalizePresetWeights(settings.probabilityWeights, name);
    const totalLandscapeCount = getLandscapeCount(sourceExpansions);
    const hasInvalidEditionSelection =
      !editionSelections || typeof editionSelections !== 'object' || Array.isArray(editionSelections) ||
      Object.entries(editionSelections).some(([id, editionId]) => {
        const family = EDITION_FAMILIES.find((item) => item.id === id);
        return !family || !family.editions.some((edition) => edition.id === editionId);
      });
    if (normalizedExpansionIds.some((id) => typeof id !== 'string' ||
          !(expansionIds.has(id) || (settings.editionSelections === undefined && sourceExpansionIds.has(id)))) ||
        new Set(normalizedExpansionIds).size !== normalizedExpansionIds.length ||
        hasInvalidEditionSelection ||
        !Number.isInteger(kingdomSize) || kingdomSize < 1 || kingdomSize > cardsFrom(sourceExpansions, true).length ||
        typeof randomizeSize !== 'boolean' ||
        typeof randomizeExpansionCount !== 'boolean' ||
        typeof randomizeLandscapeCount !== 'boolean' ||
        !Number.isInteger(minCards) || minCards < 1 || minCards > cardsFrom(sourceExpansions, true).length ||
        !Number.isInteger(maxCards) || maxCards < 1 || maxCards > cardsFrom(sourceExpansions, true).length ||
        minCards > maxCards ||
        !Number.isInteger(fixedExpansionCountSetting) || fixedExpansionCountSetting < 1 ||
        fixedExpansionCountSetting > expansions.length ||
        (!randomizeExpansionCount &&
          fixedExpansionCountSetting > (randomizeSize ? maxCards : kingdomSize)) ||
        !Number.isInteger(fixedLandscapeCountSetting) || fixedLandscapeCountSetting < 0 ||
        fixedLandscapeCountSetting > totalLandscapeCount ||
        !Number.isInteger(settings.minExpansions) || settings.minExpansions < 1 || settings.minExpansions > expansions.length ||
        !Number.isInteger(settings.maxExpansions) || settings.maxExpansions < 1 || settings.maxExpansions > expansions.length ||
        (randomizeExpansionCount &&
          (settings.minExpansions > (randomizeSize ? maxCards : kingdomSize) ||
            settings.maxExpansions > (randomizeSize ? maxCards : kingdomSize) ||
            settings.minExpansions > settings.maxExpansions)) ||
        !Number.isInteger(settings.minLandscapes) || settings.minLandscapes < 0 || settings.minLandscapes > totalLandscapeCount ||
        !Number.isInteger(settings.maxLandscapes) || settings.maxLandscapes < 0 || settings.maxLandscapes > totalLandscapeCount ||
        settings.minLandscapes > settings.maxLandscapes ||
        !['expansions', 'cards'].includes(settings.randomizationMode) ||
        !['all', 'picked'].includes(settings.landscapePoolMode) ||
        !['alphabetical', 'release'].includes(expansionSortMode) ||
        !['picked', 'expansion', 'alphabetical', 'cost'].includes(kingdomSortSetting) ||
        !Array.isArray(ownedIds) || ownedIds.some((id) => !expansionIds.has(id)) ||
        new Set(ownedIds).size !== ownedIds.length ||
        typeof hideUnownedSetting !== 'boolean' ||
        typeof standardCostGuaranteesSetting !== 'boolean' ||
        typeof includeLandscapesInCostGuaranteesSetting !== 'boolean' ||
        typeof includePrerequisiteLandscapesInCountSetting !== 'boolean' ||
        !Array.isArray(normalizedCostTargets) ||
        normalizedCostTargets.some((target) =>
          !target || !Number.isSafeInteger(target.cost) || target.cost < 0 ||
          !Number.isSafeInteger(target.count) || target.count < 1
        ) ||
        new Set(normalizedCostTargets.map((target) => target.cost)).size !== normalizedCostTargets.length ||
        !Array.isArray(excludedTypesSetting) ||
        excludedTypesSetting.some((type) => !CARD_TYPE_FLAGS.some(([, knownType]) => knownType === type)) ||
        new Set(excludedTypesSetting).size !== excludedTypesSetting.length ||
        !minimumTypesSetting || typeof minimumTypesSetting !== 'object' || Array.isArray(minimumTypesSetting) ||
        !isValidTypeCounts(minimumTypesSetting) ||
        !isValidTypeCounts(maximumTypesSetting, true, true) ||
        !isValidTypeCounts(conditionalTypesSetting) ||
        !isValidSpecialGuarantees ||
        typeNames.some((type) =>
          normalizedMinimumTypes[type] > normalizedMaximumTypes[type] ||
          normalizedConditionalTypes[type] === 1 ||
          ((normalizedMinimumTypes[type] > 0 || normalizedConditionalTypes[type] > 0) &&
            excludedTypesSetting.includes(type))
        )) {
      throw new Error(`Saved preset "${name}" contains unsupported settings.`);
    }

    return {
      name,
      settings: {
        expansionIds: normalizedExpansionIds,
        editionSelections,
        kingdomSize,
        randomizeKingdomSize: randomizeSize,
        minKingdomSize: minCards,
        maxKingdomSize: maxCards,
        randomizeExpansions: randomizeExpansionCount,
        expansionCount: fixedExpansionCountSetting,
        minExpansions: settings.minExpansions,
        maxExpansions: settings.maxExpansions,
        randomizationMode: settings.randomizationMode,
        randomizeLandscapes: randomizeLandscapeCount,
        landscapeCount: fixedLandscapeCountSetting,
        minLandscapes: settings.minLandscapes,
        maxLandscapes: settings.maxLandscapes,
        landscapePoolMode: settings.landscapePoolMode,
        expansionSort: expansionSortMode,
        kingdomSort: kingdomSortSetting,
        ownedExpansionIds: ownedIds,
        hideUnowned: hideUnownedSetting,
        standardCostGuarantees: standardCostGuaranteesSetting,
        includeLandscapesInCostGuarantees: includeLandscapesInCostGuaranteesSetting,
        includePrerequisiteLandscapesInCount: includePrerequisiteLandscapesInCountSetting,
        customCostTargets: normalizedCostTargets,
        excludedCardTypes: excludedTypesSetting,
        minimumCardTypes: normalizedMinimumTypes,
        maximumCardTypes: normalizedMaximumTypes,
        conditionalCardTypes: normalizedConditionalTypes,
        specialCardGuarantees: Object.fromEntries(SPECIAL_CARD_GUARANTEES.map((guarantee) =>
          [guarantee.id, getTypeCountSetting(specialGuaranteesSetting, guarantee.id, false) === true]
        )),
        probabilityWeights: normalizedWeights
      }
    };
  });
}

function renderPresetOptions(presets, selectedName = '') {
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Choose a preset';
  presetSelect.replaceChildren(placeholder, ...presets.map((preset) => {
    const option = document.createElement('option');
    option.value = preset.name;
    option.textContent = preset.name;
    option.selected = preset.name === selectedName;
    return option;
  }));
  loadPresetButton.disabled = !selectedName;
  deletePresetButton.disabled = !selectedName;
}

function getCurrentPresetSettings() {
  return {
    expansionIds: [...expansionList.querySelectorAll('input[data-expansion-id]:checked')].map((input) => input.value),
    editionSelections: Object.fromEntries(
      [...expansionList.querySelectorAll('select[data-expansion-id]')]
        .map((select) => [select.dataset.expansionId, select.value])
    ),
    kingdomSize: preferredKingdomSize,
    randomizeKingdomSize: randomizeKingdomSize.checked,
    minKingdomSize: Number(minKingdomSize.value),
    maxKingdomSize: Number(maxKingdomSize.value),
    randomizeExpansions: randomizeExpansions.checked,
    expansionCount: preferredExpansionCount,
    minExpansions: randomizeExpansions.checked
      ? Number(minExpansions.value)
      : preferredMinExpansions,
    maxExpansions: randomizeExpansions.checked
      ? Number(maxExpansions.value)
      : preferredMaxExpansions,
    randomizationMode,
    randomizeLandscapes: randomizeLandscapes.checked,
    landscapeCount: preferredLandscapeCount,
    minLandscapes: Number(minLandscapes.value),
    maxLandscapes: Number(maxLandscapes.value),
    landscapePoolMode,
    expansionSort: expansionSort.value,
    kingdomSort: kingdomSortMode,
    ownedExpansionIds: [...ownedExpansionIds],
    hideUnowned: hideUnowned.checked,
    standardCostGuarantees: standardCostGuarantees.checked,
    includeLandscapesInCostGuarantees: includeLandscapesInCostGuarantees.checked,
    includePrerequisiteLandscapesInCount: includePrerequisiteLandscapesInCount.checked,
    customCostTargets: [...customCostTargets],
    excludedCardTypes: [...excludedCardTypes],
    minimumCardTypes: Object.fromEntries(
      [...cardTypeOptionsElement.querySelectorAll('input[data-card-type-minimum]')]
        .map((input) => [input.dataset.cardTypeMinimum, Number(input.value)])
    ),
    maximumCardTypes: Object.fromEntries(
      [...cardTypeOptionsElement.querySelectorAll('input[data-card-type-maximum]')]
        .filter((input) => input.value.trim() !== '')
        .map((input) => [input.dataset.cardTypeMaximum, Number(input.value)])
    ),
    conditionalCardTypes: Object.fromEntries(
      [...cardTypeOptionsElement.querySelectorAll('input[data-card-type-if-single]')]
        .map((input) => [input.dataset.cardTypeIfSingle, Number(input.value)])
        .filter(([, count]) => count > 0)
    ),
    specialCardGuarantees: Object.fromEntries(SPECIAL_CARD_GUARANTEES.map((guarantee) =>
      [guarantee.id, document.querySelector(`#${guarantee.id}`).checked]
    )),
    probabilityWeights: JSON.parse(JSON.stringify(probabilityWeights))
  };
}

function applyPresetSettings(settings) {
  const enabledIds = new Set(settings.expansionIds);
  for (const input of expansionList.querySelectorAll('input[data-expansion-id]')) {
    input.checked = enabledIds.has(input.value);
  }
  for (const select of expansionList.querySelectorAll('select[data-expansion-id]')) {
    select.value = settings.editionSelections[select.dataset.expansionId] || 'second';
  }
  ownedExpansionIds = new Set(settings.ownedExpansionIds);
  for (const input of expansionList.querySelectorAll('input[data-owned-expansion-id]')) {
    input.checked = ownedExpansionIds.has(input.dataset.ownedExpansionId);
  }
  randomizeKingdomSize.checked = settings.randomizeKingdomSize;
  randomizeExpansions.checked = settings.randomizeExpansions;
  randomizeLandscapes.checked = settings.randomizeLandscapes;
  preferredKingdomSize = settings.kingdomSize;
  preferredExpansionCount = settings.expansionCount;
  preferredMinExpansions = settings.minExpansions;
  preferredMaxExpansions = settings.maxExpansions;
  preferredLandscapeCount = settings.landscapeCount;
  hideUnowned.checked = settings.hideUnowned;
  standardCostGuarantees.checked = settings.standardCostGuarantees;
  includeLandscapesInCostGuarantees.checked = settings.includeLandscapesInCostGuarantees;
  includePrerequisiteLandscapesInCount.checked = settings.includePrerequisiteLandscapesInCount;
  customCostTargets = [...settings.customCostTargets];
  renderCustomCostTargets();
  excludedCardTypes = new Set(settings.excludedCardTypes);
  for (const input of cardTypeOptionsElement.querySelectorAll('input[data-card-type-exclude]')) {
    input.checked = excludedCardTypes.has(input.dataset.cardTypeExclude);
  }
  for (const input of cardTypeOptionsElement.querySelectorAll('input[data-card-type-minimum]')) {
    input.value = String(settings.minimumCardTypes[input.dataset.cardTypeMinimum] || 0);
  }
  for (const input of cardTypeOptionsElement.querySelectorAll('input[data-card-type-maximum]')) {
    const type = input.dataset.cardTypeMaximum;
    input.value = Number.isFinite(settings.maximumCardTypes[type])
      ? String(settings.maximumCardTypes[type])
      : '';
  }
  for (const input of cardTypeOptionsElement.querySelectorAll('input[data-card-type-if-single]')) {
    input.value = String(settings.conditionalCardTypes[input.dataset.cardTypeIfSingle] || 0);
  }
  for (const guarantee of SPECIAL_CARD_GUARANTEES) {
    document.querySelector(`#${guarantee.id}`).checked =
      settings.specialCardGuarantees[guarantee.id] === true;
  }
  expansionSort.value = settings.expansionSort;
  kingdomSortMode = settings.kingdomSort;
  kingdomSort.value = kingdomSortMode;
  probabilityWeights = settings.probabilityWeights;
  sortExpansionOptions();
  refreshExpansionControls();
  minKingdomSize.value = String(settings.minKingdomSize);
  maxKingdomSize.value = String(settings.maxKingdomSize);
  refreshExpansionControls();
  expansionCountSelect.value = String(Math.min(
    preferredExpansionCount,
    expansionCountSelect.options.length
  ));
  landscapeCountSelect.value = String(preferredLandscapeCount);
  minExpansions.value = String(settings.minExpansions);
  maxExpansions.value = String(settings.maxExpansions);
  minLandscapes.value = String(settings.minLandscapes);
  maxLandscapes.value = String(settings.maxLandscapes);
  randomizationMode = settings.randomizationMode;
  landscapePoolMode = settings.landscapePoolMode;
  localStorage.setItem(OWNED_STORAGE_KEY, JSON.stringify([...ownedExpansionIds]));
  setSegment(['mode-expansions', 'mode-cards'], `mode-${randomizationMode}`);
  setSegment(['landscape-all', 'landscape-picked'], `landscape-${landscapePoolMode}`);
  refreshExpansionControls();
  validationMessage.textContent = '';
}

function showPresetError(error) {
  presetStatus.textContent = error instanceof Error
    ? error.message
    : 'The preset could not be saved. Check browser storage permissions and try again.';
  presetStatus.style.color = 'var(--red)';
}

function initializePresetManager() {
  try {
    renderPresetOptions(readPresets());
  } catch (error) {
    renderPresetOptions([]);
    showPresetError(error);
  }
}

function savePreset() {
  const name = presetName.value.trim();
  if (!name) {
    presetStatus.textContent = 'Enter a name for this preset first.';
    presetStatus.style.color = 'var(--red)';
    presetName.focus();
    return;
  }

  try {
    const presets = readPresets();
    const existingIndex = presets.findIndex((preset) => preset.name.toLocaleLowerCase() === name.toLocaleLowerCase());
    const savedName = existingIndex === -1 ? name : presets[existingIndex].name;
    const preset = { name: savedName, settings: getCurrentPresetSettings() };
    if (existingIndex === -1) presets.push(preset);
    else presets[existingIndex] = preset;
    localStorage.setItem(PRESET_STORAGE_KEY, JSON.stringify(presets));
    renderPresetOptions(presets, savedName);
    presetStatus.textContent = existingIndex === -1 ? `Saved "${savedName}".` : `Updated "${savedName}".`;
    presetStatus.style.color = 'var(--green)';
  } catch (error) {
    showPresetError(error);
  }
}

function loadPreset() {
  const selectedName = presetSelect.value;
  if (!selectedName) return;
  try {
    const presets = readPresets();
    const preset = presets.find((savedPreset) => savedPreset.name === selectedName);
    if (!preset) {
      renderPresetOptions(presets);
      presetStatus.textContent = 'That preset is no longer available.';
      presetStatus.style.color = 'var(--red)';
      return;
    }
    applyPresetSettings(preset.settings);
    presetName.value = preset.name;
    presetStatus.textContent = `Loaded "${preset.name}".`;
    presetStatus.style.color = 'var(--green)';
  } catch (error) {
    showPresetError(error);
  }
}

function deletePreset() {
  const selectedName = presetSelect.value;
  if (!selectedName) return;
  try {
    const presets = readPresets();
    const remainingPresets = presets.filter((preset) => preset.name !== selectedName);
    if (remainingPresets.length === presets.length) {
      renderPresetOptions(remainingPresets);
      presetStatus.textContent = 'That preset is no longer available.';
      presetStatus.style.color = 'var(--red)';
      return;
    }
    localStorage.setItem(PRESET_STORAGE_KEY, JSON.stringify(remainingPresets));
    renderPresetOptions(remainingPresets);
    presetName.value = '';
    presetStatus.textContent = `Deleted "${selectedName}".`;
    presetStatus.style.color = 'var(--green)';
  } catch (error) {
    showPresetError(error);
  }
}

function getKingdomSnapshot(name) {
  return {
    version: 1,
    name,
    expansions: lastKingdom.expansions.map((expansion) => ({
      id: expansion.id,
      editionId: expansion.editionId || null
    })),
    cards: lastKingdom.cards.map((card) => ({
      setId: card.sourceSetId,
      name: card.name,
      expansionId: card.expansion.id
    })),
    landscapes: lastLandscapes.map((landscape) => ({
      setId: landscape.sourceSetId,
      name: landscape.name,
      expansionId: landscape.expansion.id,
      expansionName: landscape.expansion.name,
      expansionColor: landscape.expansion.color
    })),
    landscapePool: lastLandscapePool.map((landscape) => ({
      setId: landscape.sourceSetId,
      name: landscape.name,
      expansionId: landscape.expansion.id,
      expansionName: landscape.expansion.name,
      expansionColor: landscape.expansion.color
    })),
    lockedCards: lastKingdom.cards
      .filter((card) => lockedCardKeys.has(cardBanKey(card.sourceSetId, card.name)))
      .map((card) => ({ setId: card.sourceSetId, name: card.name }))
  };
}

function normalizeSavedKingdom(saved, index) {
  const entryLabel = typeof saved?.name === 'string' && saved.name.trim()
    ? `"${saved.name.trim()}"`
    : `#${index + 1}`;
  if (!saved || typeof saved !== 'object' || saved.version !== 1 ||
      typeof saved.name !== 'string' || !saved.name.trim() ||
      !Array.isArray(saved.expansions) || !Array.isArray(saved.cards) ||
      !Array.isArray(saved.landscapes) || !Array.isArray(saved.lockedCards) ||
      (saved.landscapePool !== undefined && !Array.isArray(saved.landscapePool))) {
    throw new Error(`Saved kingdom ${entryLabel} has an invalid format.`);
  }
  const name = saved.name.trim();
  const selectedExpansions = new Map();
  const normalizedExpansions = saved.expansions.map((item) => {
    if (!item || typeof item.id !== 'string') {
      throw new Error(`Saved kingdom "${name}" contains an invalid expansion.`);
    }
    const base = expansions.find((expansion) => expansion.id === item.id);
    if (!base) throw new Error(`Saved kingdom "${name}" uses an unknown expansion.`);
    let edition;
    if (base.editionOptions) {
      edition = base.editionOptions.find((option) => option.id === item.editionId);
      if (!edition) throw new Error(`Saved kingdom "${name}" has an invalid ${base.name} edition.`);
    } else if (item.editionId !== null) {
      throw new Error(`Saved kingdom "${name}" has an invalid expansion edition.`);
    }
    const sources = edition
      ? edition.setIds.map((id) => sourceExpansionById.get(id))
      : [base];
    const selected = {
      ...base,
      editionId: edition ? edition.id : undefined,
      cards: sources.flatMap((source) => source.cards),
      landscapes: sources.flatMap((source) => source.landscapes)
    };
    if (selectedExpansions.has(selected.id)) {
      throw new Error(`Saved kingdom "${name}" contains a duplicate expansion.`);
    }
    selectedExpansions.set(selected.id, selected);
    return selected;
  });
  if (!normalizedExpansions.length) {
    throw new Error(`Saved kingdom "${name}" does not include any expansions.`);
  }

  const seenCardNames = new Set();
  const cards = saved.cards.map((item) => {
    if (!item || typeof item.setId !== 'string' || typeof item.name !== 'string' ||
        typeof item.expansionId !== 'string') {
      throw new Error(`Saved kingdom "${name}" contains an invalid card.`);
    }
    const expansion = selectedExpansions.get(item.expansionId);
    const card = expansion?.cards.find((candidate) =>
      candidate.sourceSetId === item.setId && candidate.name === item.name
    );
    if (!card || seenCardNames.has(item.name)) {
      throw new Error(`Saved kingdom "${name}" contains an unknown or duplicate card.`);
    }
    seenCardNames.add(item.name);
    return { ...card, expansion };
  });
  if (!cards.length) throw new Error(`Saved kingdom "${name}" has no Kingdom cards.`);

  const resolveLandscape = (item) => {
    if (!item || typeof item.setId !== 'string' || typeof item.name !== 'string' ||
        typeof item.expansionId !== 'string' || typeof item.expansionName !== 'string' ||
        typeof item.expansionColor !== 'string') {
      throw new Error(`Saved kingdom "${name}" contains an invalid landscape.`);
    }
    const source = sourceExpansionById.get(item.setId);
    const landscape = source?.landscapes.find((candidate) => candidate.name === item.name);
    if (!landscape) throw new Error(`Saved kingdom "${name}" contains an unknown landscape.`);
    return {
      ...landscape,
      expansion: {
        id: item.expansionId,
        name: item.expansionName,
        color: item.expansionColor
      }
    };
  };
  const landscapes = saved.landscapes.map(resolveLandscape);
  const landscapePool = (saved.landscapePool || [])
    .map(resolveLandscape)
    .filter((landscape) =>
      !bannedLandscapeKeys.has(landscapeBanKey(landscape.sourceSetId, landscape.name))
    );
  const lockedCards = saved.lockedCards.map((item) => {
    if (!item || typeof item.setId !== 'string' || typeof item.name !== 'string' ||
        !cards.some((card) => card.sourceSetId === item.setId && card.name === item.name)) {
      throw new Error(`Saved kingdom "${name}" contains an invalid locked card.`);
    }
    return cardBanKey(item.setId, item.name);
  });
  return {
    name,
    expansions: normalizedExpansions,
    cards,
    landscapes,
    landscapePool,
    lockedCards: [...new Set(lockedCards)]
  };
}

function readSavedKingdoms() {
  const storedValue = localStorage.getItem(KINGDOM_STORAGE_KEY);
  if (storedValue === null) return [];
  let parsed;
  try {
    parsed = JSON.parse(storedValue);
  } catch (error) {
    throw new Error(`Saved kingdoms could not be parsed: ${error.message}`);
  }
  if (!Array.isArray(parsed)) throw new Error('Saved kingdoms have an invalid format.');
  const names = new Set();
  return parsed.map((entry, index) => {
    const kingdom = normalizeSavedKingdom(entry, index);
    const normalizedName = kingdom.name.toLocaleLowerCase();
    if (names.has(normalizedName)) {
      throw new Error(`Saved kingdoms contain duplicate names: ${kingdom.name}.`);
    }
    names.add(normalizedName);
    return kingdom;
  });
}

function renderKingdomOptions(kingdoms, selectedName = '') {
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Saved kingdoms';
  kingdomSelect.replaceChildren(placeholder, ...kingdoms.map((kingdom) => {
    const option = document.createElement('option');
    option.value = kingdom.name;
    option.textContent = kingdom.name;
    option.selected = kingdom.name === selectedName;
    return option;
  }));
  loadKingdomButton.disabled = !selectedName;
  deleteKingdomButton.disabled = !selectedName;
  exportKingdomButton.disabled = !lastKingdom;
  saveKingdomButton.disabled = !lastKingdom;
  rerollUnlockedButton.disabled = !lastKingdom;
}

function initializeKingdomLibrary() {
  try {
    renderKingdomOptions(readSavedKingdoms());
  } catch (error) {
    kingdomLibraryStatus.textContent = error.message;
    kingdomLibraryStatus.classList.add('is-error');
    renderKingdomOptions([]);
  }
}

function saveKingdom() {
  const name = kingdomName.value.trim();
  if (!lastKingdom) return;
  if (!name) {
    kingdomLibraryStatus.textContent = 'Enter a name for this kingdom first.';
    kingdomLibraryStatus.classList.add('is-error');
    kingdomName.focus();
    return;
  }
  try {
    const kingdoms = readSavedKingdoms();
    const existingIndex = kingdoms.findIndex((kingdom) =>
      kingdom.name.toLocaleLowerCase() === name.toLocaleLowerCase()
    );
    const savedName = existingIndex === -1 ? name : kingdoms[existingIndex].name;
    const snapshot = getKingdomSnapshot(savedName);
    if (existingIndex === -1) kingdoms.push(normalizeSavedKingdom(snapshot, kingdoms.length));
    else kingdoms[existingIndex] = normalizeSavedKingdom(snapshot, existingIndex);
    localStorage.setItem(KINGDOM_STORAGE_KEY, JSON.stringify(kingdoms.map((kingdom) =>
      getKingdomSnapshotFromNormalized(kingdom)
    )));
    renderKingdomOptions(kingdoms, savedName);
    kingdomLibraryStatus.textContent = existingIndex === -1
      ? `Saved "${savedName}".`
      : `Updated "${savedName}".`;
    kingdomLibraryStatus.classList.remove('is-error');
  } catch (error) {
    kingdomLibraryStatus.textContent = error.message;
    kingdomLibraryStatus.classList.add('is-error');
  }
}

function getKingdomSnapshotFromNormalized(kingdom) {
  return {
    version: 1,
    name: kingdom.name,
    expansions: kingdom.expansions.map((expansion) => ({
      id: expansion.id,
      editionId: expansion.editionId || null
    })),
    cards: kingdom.cards.map((card) => ({
      setId: card.sourceSetId,
      name: card.name,
      expansionId: card.expansion.id
    })),
    landscapes: kingdom.landscapes.map((landscape) => ({
      setId: landscape.sourceSetId,
      name: landscape.name,
      expansionId: landscape.expansion.id,
      expansionName: landscape.expansion.name,
      expansionColor: landscape.expansion.color
    })),
    landscapePool: kingdom.landscapePool.map((landscape) => ({
      setId: landscape.sourceSetId,
      name: landscape.name,
      expansionId: landscape.expansion.id,
      expansionName: landscape.expansion.name,
      expansionColor: landscape.expansion.color
    })),
    lockedCards: kingdom.lockedCards.map((key) => {
      const [setId, name] = JSON.parse(key);
      return { setId, name };
    })
  };
}

function loadKingdom() {
  const selectedName = kingdomSelect.value;
  if (!selectedName) return;
  try {
    const kingdom = readSavedKingdoms().find((entry) => entry.name === selectedName);
    if (!kingdom) throw new Error('That saved kingdom is no longer available.');
    guidedState = null;
    lockedCardKeys = new Set(kingdom.lockedCards);
    renderResults(kingdom, kingdom.landscapes, kingdom.landscapePool);
    kingdomName.value = kingdom.name;
    kingdomLibraryStatus.textContent = `Loaded "${kingdom.name}".`;
    kingdomLibraryStatus.classList.remove('is-error');
  } catch (error) {
    kingdomLibraryStatus.textContent = error.message;
    kingdomLibraryStatus.classList.add('is-error');
  }
}

function deleteKingdom() {
  const selectedName = kingdomSelect.value;
  if (!selectedName) return;
  try {
    const kingdoms = readSavedKingdoms();
    const remaining = kingdoms.filter((kingdom) => kingdom.name !== selectedName);
    if (remaining.length === kingdoms.length) {
      throw new Error('That saved kingdom is no longer available.');
    }
    localStorage.setItem(KINGDOM_STORAGE_KEY, JSON.stringify(remaining.map(getKingdomSnapshotFromNormalized)));
    renderKingdomOptions(remaining);
    kingdomLibraryStatus.textContent = `Deleted "${selectedName}".`;
    kingdomLibraryStatus.classList.remove('is-error');
  } catch (error) {
    kingdomLibraryStatus.textContent = error.message;
    kingdomLibraryStatus.classList.add('is-error');
  }
}

function exportKingdom() {
  if (!lastKingdom) return;
  const name = kingdomName.value.trim() || 'Dominion Kingdom';
  try {
    const snapshot = getKingdomSnapshot(name);
    const blob = new Blob([`${JSON.stringify(snapshot, null, 2)}\n`], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const download = document.createElement('a');
    download.href = url;
    download.download = `${name.replace(/[<>:"/\\|?*]+/g, '-').replace(/\s+/g, '-').slice(0, 60) || 'dominion-kingdom'}.json`;
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    kingdomLibraryStatus.textContent = `Exported "${name}" as JSON.`;
    kingdomLibraryStatus.classList.remove('is-error');
  } catch (error) {
    kingdomLibraryStatus.textContent = error.message;
    kingdomLibraryStatus.classList.add('is-error');
  }
}

async function importKingdom(event) {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const snapshot = JSON.parse(await file.text());
    const kingdoms = readSavedKingdoms();
    const importedKingdom = normalizeSavedKingdom(snapshot, kingdoms.length);
    const existingIndex = kingdoms.findIndex((kingdom) =>
      kingdom.name.toLocaleLowerCase() === importedKingdom.name.toLocaleLowerCase()
    );
    if (existingIndex === -1) kingdoms.push(importedKingdom);
    else kingdoms[existingIndex] = importedKingdom;
    localStorage.setItem(KINGDOM_STORAGE_KEY, JSON.stringify(
      kingdoms.map(getKingdomSnapshotFromNormalized)
    ));
    renderKingdomOptions(kingdoms, importedKingdom.name);
    kingdomName.value = importedKingdom.name;
    kingdomLibraryStatus.textContent = existingIndex === -1
      ? `Imported "${importedKingdom.name}".`
      : `Updated "${importedKingdom.name}" from the imported file.`;
    kingdomLibraryStatus.classList.remove('is-error');
  } catch (error) {
    kingdomLibraryStatus.textContent = error.message;
    kingdomLibraryStatus.classList.add('is-error');
  } finally {
    importKingdomFile.value = '';
  }
}

function refreshGuidedSettingsControls() {
  const active = Boolean(guidedState?.active);
  guidedDrawSettings.hidden = !guidedDrawToggle.checked;
  guidedDrawToggle.disabled = active;
  guidedCardRerolls.disabled = active || !guidedDrawToggle.checked;
  guidedRerollLimit.disabled =
    active || !guidedDrawToggle.checked || !guidedCardRerolls.checked;
  guidedLockExpansions.disabled = active || !guidedDrawToggle.checked;
  guidedExpansionLockTiming.disabled =
    active || !guidedDrawToggle.checked || !guidedLockExpansions.checked;
  guidedLatestRerollOnly.disabled = active || !guidedDrawToggle.checked;
}

guidedDrawToggle.addEventListener('change', refreshGuidedSettingsControls);
guidedCardRerolls.addEventListener('change', refreshGuidedSettingsControls);
guidedLockExpansions.addEventListener('change', refreshGuidedSettingsControls);
document.querySelector('#mode-expansions').addEventListener('click', () => {
  randomizationMode = 'expansions';
  setSegment(['mode-expansions', 'mode-cards'], 'mode-expansions');
});
document.querySelector('#mode-cards').addEventListener('click', () => {
  randomizationMode = 'cards';
  setSegment(['mode-expansions', 'mode-cards'], 'mode-cards');
});
kingdomSizeSelect.addEventListener('change', () => {
  preferredKingdomSize = Number(kingdomSizeSelect.value);
  refreshExpansionControls();
});
expansionCountSelect.addEventListener('change', () => {
  preferredExpansionCount = Number(expansionCountSelect.value);
  refreshExpansionControls();
});
minKingdomSize.addEventListener('change', refreshExpansionControls);
maxKingdomSize.addEventListener('change', refreshExpansionControls);
minExpansions.addEventListener('change', () => {
  preferredMinExpansions = Number(minExpansions.value);
  refreshExpansionControls();
});
maxExpansions.addEventListener('change', () => {
  preferredMaxExpansions = Number(maxExpansions.value);
  refreshExpansionControls();
});
minLandscapes.addEventListener('change', refreshExpansionControls);
maxLandscapes.addEventListener('change', refreshExpansionControls);
landscapeCountSelect.addEventListener('change', () => {
  preferredLandscapeCount = Number(landscapeCountSelect.value);
  refreshExpansionControls();
});
randomizeKingdomSize.addEventListener('change', refreshExpansionControls);
randomizeExpansions.addEventListener('change', refreshExpansionControls);
randomizeLandscapes.addEventListener('change', refreshExpansionControls);
includePrerequisiteLandscapesInCount.addEventListener('change', () => {
  if (lastKingdom) renderResults(lastKingdom, lastLandscapes, lastLandscapePool);
});
expansionSort.addEventListener('change', sortExpansionOptions);
hideUnowned.addEventListener('change', refreshExpansionControls);
standardCostGuarantees.addEventListener('change', refreshCostCoverage);
includeLandscapesInCostGuarantees.addEventListener('change', refreshCostCoverage);
addCustomCostButton.addEventListener('click', addCustomCostTarget);
customCostInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    addCustomCostTarget();
  }
});
customCostCountInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    addCustomCostTarget();
  }
});
kingdomSort.addEventListener('change', () => {
  kingdomSortMode = kingdomSort.value;
  if (lastKingdom) renderResults(lastKingdom, lastLandscapes);
});
document.querySelector('#landscape-all').addEventListener('click', () => {
  landscapePoolMode = 'all';
  setSegment(['landscape-all', 'landscape-picked'], 'landscape-all');
});
document.querySelector('#landscape-picked').addEventListener('click', () => {
  landscapePoolMode = 'picked';
  setSegment(['landscape-all', 'landscape-picked'], 'landscape-picked');
});
document.querySelector('#generate-button').addEventListener('click', generateKingdom);
unbanAllCardsButton.addEventListener('click', unbanAllCards);
document.querySelector('#reset-defaults').addEventListener('click', resetEverythingToDefault);
document.querySelector('#save-preset').addEventListener('click', savePreset);
loadPresetButton.addEventListener('click', loadPreset);
deletePresetButton.addEventListener('click', deletePreset);
presetSelect.addEventListener('change', () => {
  loadPresetButton.disabled = !presetSelect.value;
  deletePresetButton.disabled = !presetSelect.value;
});
kingdomSelect.addEventListener('change', () => {
  loadKingdomButton.disabled = !kingdomSelect.value;
  deleteKingdomButton.disabled = !kingdomSelect.value;
});
saveKingdomButton.addEventListener('click', saveKingdom);
loadKingdomButton.addEventListener('click', loadKingdom);
deleteKingdomButton.addEventListener('click', deleteKingdom);
exportKingdomButton.addEventListener('click', exportKingdom);
importKingdomButton.addEventListener('click', () => importKingdomFile.click());
importKingdomFile.addEventListener('change', importKingdom);
rerollUnlockedButton.addEventListener('click', rerollUnlockedCards);
cardSearchInput.addEventListener('input', renderCardSearchResults);

function initializeSetupTabs() {
  const tabs = [...document.querySelectorAll('.setup-tab')];
  const panels = [...document.querySelectorAll('[role="tabpanel"]')];
  const settingsPanel = document.querySelector('.settings-panel');
  const resultsPanel = document.querySelector('#panel-kingdom');

  function activateTab(tabId, moveFocus = false) {
    const activeTab = document.querySelector(`#tab-${tabId}`);
    if (!activeTab) return;
    const activePanelId = activeTab.getAttribute('aria-controls');

    tabs.forEach((tab) => {
      const isActive = tab === activeTab;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.id !== activePanelId;
    });
    const isKingdom = activePanelId === resultsPanel.id;
    settingsPanel.hidden = isKingdom;
    resultsPanel.hidden = !isKingdom;
    if (moveFocus) activeTab.focus();
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activateTab(tab.id.slice(4)));
    tab.addEventListener('keydown', (event) => {
      const currentIndex = tabs.indexOf(tab);
      let nextIndex;
      if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;
      else return;
      event.preventDefault();
      activateTab(tabs[nextIndex].id.slice(4), true);
    });
  });

  document.querySelectorAll('.next-tab-button').forEach((button) => {
    button.addEventListener('click', () => activateTab(button.dataset.nextTab, true));
  });
  activateTab('expansions');
}

setupRangeSelects();
initializeExpansionOwnership();
initializeCardTypeSettings();
try {
  initializeBannedCards();
} catch (error) {
  validationMessage.textContent = `Card exclusions could not be loaded: ${error.message}`;
}
try {
  initializeBannedLandscapes();
} catch (error) {
  validationMessage.textContent = `Landscape exclusions could not be loaded: ${error.message}`;
}
renderBannedCards();
renderExpansionOptions();
initializePresetManager();
initializeKingdomLibrary();
refreshGuidedSettingsControls();
initializeSetupTabs();

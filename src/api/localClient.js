// Local data layer for Debt Tracker. No server and no account: debts and
// their history log are stored in this browser's localStorage on this
// device. The interface mirrors what the pages already call
// (entities.Debt.list/create/update/delete, entities.HistoryLog.list/create),
// so swapping this for a hosted database later only means changing this
// one file. Both stores start empty — no sample entries.

const PROFILE_KEY = "debt_tracker_profile";

function readJSON(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function sortRecords(records, sort) {
  const sorted = [...records];
  if (!sort) return sorted;
  const descending = sort.startsWith("-");
  const field = descending ? sort.slice(1) : sort;
  sorted.sort((a, b) => {
    const av = a[field];
    const bv = b[field];
    if (av === bv) return 0;
    if (av === undefined || av === null) return 1;
    if (bv === undefined || bv === null) return -1;
    const cmp = typeof av === "number" && typeof bv === "number"
      ? av - bv
      : String(av).localeCompare(String(bv));
    return descending ? -cmp : cmp;
  });
  return sorted;
}

// Generic localStorage-backed entity store. Each entity gets its own key.
function makeEntity(storageKey, defaults = {}) {
  const read = () => {
    const value = readJSON(storageKey, []);
    return Array.isArray(value) ? value : [];
  };
  const write = (records) => localStorage.setItem(storageKey, JSON.stringify(records));

  const createOne = (data) => {
    const now = new Date().toISOString();
    return {
      ...defaults,
      ...data,
      id: crypto.randomUUID(),
      created_date: now,
      updated_date: now,
    };
  };

  return {
    async list(sort, limit = 500) {
      return sortRecords(read(), sort).slice(0, limit);
    },
    async filter(criteria = {}, sort, limit = 500) {
      const records = read().filter((record) =>
        Object.entries(criteria).every(([key, value]) => record[key] === value)
      );
      return sortRecords(records, sort).slice(0, limit);
    },
    async get(id) {
      return read().find((record) => record.id === id) ?? null;
    },
    async create(data) {
      const record = createOne(data);
      const records = read();
      records.push(record);
      write(records);
      return record;
    },
    async bulkCreate(items = []) {
      const created = items.map(createOne);
      write([...read(), ...created]);
      return created;
    },
    async update(id, data) {
      const records = read();
      const index = records.findIndex((record) => record.id === id);
      if (index === -1) throw new Error("Record not found");
      records[index] = {
        ...records[index],
        ...data,
        id: records[index].id,
        created_date: records[index].created_date,
        updated_date: new Date().toISOString(),
      };
      write(records);
      return records[index];
    },
    async delete(id) {
      write(read().filter((record) => record.id !== id));
      return { id };
    },
    async bulkDelete(ids = []) {
      const drop = new Set(ids);
      write(read().filter((record) => !drop.has(record.id)));
      return { deleted: ids.length };
    },
  };
}

const DEFAULT_PROFILE = {
  id: "local-user",
  full_name: "Casey Goldstein",
  email: "",
  role: "user",
};

function readProfile() {
  return { ...DEFAULT_PROFILE, ...readJSON(PROFILE_KEY, {}) };
}

export const localClient = {
  entities: {
    Debt: makeEntity("debt_tracker_debts", { status: "pending" }),
    HistoryLog: makeEntity("debt_tracker_history"),
  },
  // No login: the app is Casey's personal tracker and opens straight to
  // the dashboard. These stubs keep the old call shape working locally.
  auth: {
    async me() {
      return readProfile();
    },
    async updateMe(data = {}) {
      const profile = { ...readProfile(), ...data, id: DEFAULT_PROFILE.id };
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      return profile;
    },
    async isAuthenticated() {
      return true;
    },
    logout() {},
    redirectToLogin() {},
  },
};

// Types are not needed in JavaScript, but we'll keep this file for documentation purposes
// In JavaScript, we'll use JSDoc comments for type information

/**
 * @typedef {Object} BudgetItem
 * @property {string} id
 * @property {string} userId
 * @property {number} income
 * @property {number} bills
 * @property {number} food
 * @property {number} transport
 * @property {number} subscriptions
 * @property {number} miscellaneous
 * @property {Date} createdAt
 * @property {Date} updatedAt
 */

/**
 * @typedef {Object} BudgetFormData
 * @property {number} income
 * @property {number} bills
 * @property {number} food
 * @property {number} transport
 * @property {number} subscriptions
 * @property {number} miscellaneous
 */

/**
 * @typedef {Object} SyncStatus
 * @property {'LOCAL_ONLY' | 'SYNC_PENDING' | 'SYNCED'} status
 * @property {Date} [lastSynced]
 */
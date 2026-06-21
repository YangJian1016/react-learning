export const TASK_ACTIONS = {
  DRAFT_CHANGE: 'draft/change',
  TASK_ADD: 'task/add',
  TASK_TOGGLE: 'task/toggle',
  TASK_REMOVE: 'task/remove',
  TASK_CLEAR_DONE: 'task/clearDone',
  FILTER_CHANGE: 'filter/change',
};

export const FILTERS = {
  ALL: 'all',
  ACTIVE: 'active',
  DONE: 'done',
};

export function draftChangeAction(value) {
  return { type: TASK_ACTIONS.DRAFT_CHANGE, payload: value };
}

export function taskAddAction(priority = 'medium') {
  return { type: TASK_ACTIONS.TASK_ADD, payload: { priority } };
}

export function taskToggleAction(taskId) {
  return { type: TASK_ACTIONS.TASK_TOGGLE, payload: taskId };
}

export function taskRemoveAction(taskId) {
  return { type: TASK_ACTIONS.TASK_REMOVE, payload: taskId };
}

export function taskClearDoneAction() {
  return { type: TASK_ACTIONS.TASK_CLEAR_DONE };
}

export function filterChangeAction(filter) {
  return { type: TASK_ACTIONS.FILTER_CHANGE, payload: filter };
}

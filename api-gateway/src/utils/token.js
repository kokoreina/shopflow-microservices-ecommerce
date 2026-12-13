export const bearer = (value) => /^Bearer [^\s]+$/.test(value || '');

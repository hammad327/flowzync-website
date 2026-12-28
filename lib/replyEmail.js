export function validReplyEmail(value) {
  if (typeof value !== 'string') return false;
  const email = value.trim();
  const [local] = email.split('@');
  return email.length <= 160 && local.length <= 64 &&
    !email.includes('..') && !local.startsWith('.') && !local.endsWith('.') &&
    /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(email);
}

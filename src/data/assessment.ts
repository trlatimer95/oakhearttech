// The Software Rescue Assessment offer and the first-call line. Change the price or the scope here and every page follows.
const price = '$1,000 launch rate';
const scope = 'up to about 15 hours of work';

export const assessment = {
  price,
  // First item of the "what it includes" lists. The credit toward fixes has its own item there.
  item: `One application: ${price}, ${scope}`,
  sentence: `The assessment is a ${price} for one app, ${scope}, credited toward fixes.`,
  large: 'If your software is unusually large, I’ll tell you on the first call and quote it separately, before you pay anything.',
};

export const firstCall =
  'The first call is free. Tell me what’s happening, and I’ll tell you whether I can help and give you a short list of suggestions, whether or not you hire me.';

const publicRouteMetadata=[
  [/^\/faq(?:s)?$/,'FAQs','Ordering, customisation, delivery and exchanges at House of Ladies.'],
  [/^\/size-guide$/,'Size Guide','How to measure and choose your House of Ladies size.'],
  [/^\/returns$/,'Returns and Exchanges','Support for damaged or incorrect products and customised items.'],
  [/^\/customise$/,'Customise Your Own','Explore abayas from House of Ladies.'],
  [/^\/contact$/,'Contact Us','Contact House of Ladies through WhatsApp and Instagram.'],
  [/^\/$/,'A considered wardrobe','Discover the latest House of Ladies collection.'],
  [/^\/shop$/,'The collection','Explore considered pieces from House of Ladies.'],
  [/^\/search$/,'Search','Search House of Ladies collection.'],
  [/^\/collections(\/|$)/,'Collections','Explore collections from House of Ladies.'],
  [/^\/accessories(\/|$)/,'Accessories','Explore accessories from House of Ladies.'],
  [/^\/product\//,'Product','Discover a considered piece from House of Ladies.'],
  [/^\/about$/,'Our perspective','The point of view behind House of Ladies.'],
  [/^\/register$/,'Create an account','Create your House of Ladies account.'],
  [/^\/reset-password$/,'Choose a new password','Reset your House of Ladies account password.'],
  [/^\/login$/,'Sign in','Access your House of Ladies wardrobe.'],
  [/^\/auth$/,'Sign in','Access your House of Ladies wardrobe.'],
  [/^\/cart$/,'Shopping bag','Review the pieces in your House of Ladies bag.'],
  [/^\/checkout$/,'Checkout','Complete your House of Ladies order.'],
  [/^\/order-confirmation\//,'Order confirmation','Review your House of Ladies order confirmation.'],
  [/^\/orders$/,'Order history','Review your House of Ladies orders.'],
  [/^\/wishlist$/,'Wishlist','Your saved House of Ladies pieces.'],
  [/^\/account$/,'My account','Manage your House of Ladies account.'],
  [/^\/support$/,'Support','Contact House of Ladies customer support.'],
  [/^\/contact-support$/,'Contact Support','Contact House of Ladies customer support.'],
];

const privateRoute=/^\/(login|register|reset-password|auth|cart|checkout|order-confirmation|orders|wishlist|account|support)(\/|$)/;

export function getStoreRouteMetadata(pathname,search=''){
  const params=new URLSearchParams(search);
  const mode=params.get('mode');
  let route=publicRouteMetadata.find(([pattern])=>pattern.test(pathname));
  if((pathname==='/reset-password'||pathname==='/login'||pathname==='/auth')&&mode==='forgot')route=[null,'Reset your password','Request a password reset for your House of Ladies account.'];
  if((pathname==='/login'||pathname==='/auth')&&mode==='signup')route=[null,'Create an account','Create your House of Ladies account.'];
  return {
    title:route?.[1]||'Page not found',
    description:route?.[2]||'The page may have moved, or the address may be incomplete.',
    noindex:!route||privateRoute.test(pathname),
  };
}
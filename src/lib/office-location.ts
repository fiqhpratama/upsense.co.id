export const officePostalAddress = {
  '@type': 'PostalAddress',
  streetAddress: 'The Kensington Office Tower, Jl. Boulevard Raya No. 1, RT.4/RW.17, Kel. Kelapa Gading Timur, Kec. Kelapa Gading',
  addressLocality: 'Kota Jakarta Utara',
  addressRegion: 'Daerah Khusus Ibukota Jakarta',
  postalCode: '14240',
  addressCountry: 'ID',
};

export const officeAddress = `${officePostalAddress.streetAddress}, ${officePostalAddress.addressLocality}, ${officePostalAddress.addressRegion} ${officePostalAddress.postalCode}`;

export const officeMapsUrl = 'https://www.google.com/maps/search/?api=1&query=The+Kensington+Office+Tower%2C+Kelapa+Gading&query_place_id=ChIJk-7lNQD1aS4RPgavfe4jCU4';

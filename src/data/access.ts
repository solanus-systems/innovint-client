export default interface InnoVintAccessData {
  globalAccess: boolean;
  ownerTags: InnoVintOwnerTag[];
}

interface InnoVintOwnerTag {
  id: number;
  publicId: string;
  internalId: number;
  name: string;
}

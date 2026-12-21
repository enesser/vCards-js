import vCardsJS = require('..');
import type { Address, Photo, SocialUrls, VCard } from '..';

const card: VCard = vCardsJS();
const address: Address = card.homeAddress;
const photo: Photo = card.photo;
const socialUrls: SocialUrls = card.socialUrls;
const formatted: string = card.getFormattedString();

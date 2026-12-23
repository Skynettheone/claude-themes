// Share images for creators' themes: the creator's picture, with their name on the card.
import {
  appearanceLabel,
  readPicture,
  runsIn,
  type Creator,
  type Listing,
} from "@/lib/creators";
import { brand, renderCard } from "@/lib/og";

const pictureOf = (listing?: Listing) =>
  listing?.hasStill ? readPicture(listing, "preview.webp") : undefined;

export const listingCard = (listing: Listing) =>
  renderCard({
    ...brand,
    eyebrow:
      listing.motion === "animated"
        ? "Animated Claude Code theme"
        : "Claude Code theme",
    title: listing.name,
    subtitle: [
      "by " + listing.creator.name,
      appearanceLabel[listing.appearance] + "  ·  " + runsIn(listing),
    ],
    picture: pictureOf(listing),
  });

export const creatorCard = (creator: Creator) =>
  renderCard({
    ...brand,
    eyebrow: "Claude Code themes",
    title: creator.name,
    subtitle: [
      new Intl.ListFormat("en").format(
        creator.listings.slice(0, 3).map((l) => l.name),
      ),
    ],
    picture: pictureOf(creator.listings[0]),
  });

# Adding content

Everything on the site comes from files in `data/`. Edit, commit to `main`, and the site redeploys in about two minutes.

## An upcoming project

Add a record to `data/projects.json` with `"stage": "proposed"` and the year. The fields donors see on its page:

```json
{
  "slug": "ojo-village-well-2027",
  "year": 2027,
  "area": "water",
  "stage": "proposed",
  "name": "Ojo Village solar borehole",
  "place": "Ojo Village, Ibadan",
  "country": "Nigeria",
  "lat": 7.5, "lng": 3.9,
  "people": null, "peopleNote": "about 8,000 residents",
  "cost": null, "budget": 25000, "raised": 0,
  "summary": "One sentence a donor can repeat.",
  "story": ["A paragraph about the village and the visit.", "Another."],
  "needs": ["What the community told us it needs", "…"],
  "paysFor": ["What a donation buys", "…"],
  "hero": "ojo-village-visit-2026.jpg",
  "photos": ["ojo-village-stream-2026.jpg"],
  "videos": ["https://youtu.be/…"],
  "source": null,
  "checkins": []
}
```

The project then appears on the Upcoming projects page, gets its own page at `/projects/ojo-village-well-2027` (the link to send donors), and shows on the impact dashboard goals. To make it fundable on the donate page, add it to `funds` in `data/giving.json` and re-run the Stripe setup.

## Photos

Drop JPEGs into `src/assets/photos/` (any size; they are resized at build) and add an entry to `src/assets/photos/index.json` with `file`, `alt` and `credit` (the photographer's name, or `null`). Reference the file name from the project's `hero` and `photos`.

## Videos

Do not put video files in the repository. Upload to YouTube (unlisted is fine) or Vimeo, then add the link:

- to `data/videos.json` for the Field videos page, with a title, a date and optionally the project slug;
- and/or to a project's `videos` list to show it on that project's page.

Instagram or Facebook video links also work; they show as a link card rather than an embed.

## Social links

Fill in `social` in `data/org.json` (Instagram, LinkedIn, Facebook, YouTube, X). Any link left `null` is simply not shown.

## Completed projects, check-ins, events

Same file, same shape. A check-in is `{ "date": "2027-06", "note": "Still flowing; caretaker replaced one tap.", "photo": "file.jpg" }` in the project's `checkins` list. Events go in `data/events.json`.

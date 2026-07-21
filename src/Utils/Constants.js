export const NETFLIX_LOGO =
  "https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2026-05-14/consent/87b6a5c0-0104-4e96-a291-092c11350111/019ae4b5-d8fb-7693-90ba-7a61d24a8837/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png";

export const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: "Bearer " + import.meta.env.VITE_TMDB_KEY,
  },
};

export const CDN_URL = "https://image.tmdb.org/t/p/w200/";

export const SUPPORTED_LANGUAGE = [
  { indentifier: "en", name: "English" },
  { indentifier: "hindi", name: "Hindi" },
  { indentifier: "spanish", name: "Spanish" },
];

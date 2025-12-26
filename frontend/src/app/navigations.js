const navigations = [
  { name: "Enseignants", path: "/enseignants", icon: "people" },
  { name: "Etudiants", path: "/etudiants", icon: "school" },
  { name: "Matieres", path: "/matieres", icon: "menu_book" },
  { name: "Volumes Horaires", path: "/volumes-horaires", icon: "schedule" },
  { name: "Decomptes", path: "/decomptes", icon: "assessment" },
  { label: "PAGES", type: "label" },
  {
    name: "Session/Auth",
    icon: "security",
    children: [
      { name: "Sign in", iconText: "SI", path: "/session/signin" },
      { name: "Sign up", iconText: "SU", path: "/session/signup" },
      { name: "Forgot Password", iconText: "FP", path: "/session/forgot-password" },
      { name: "Error", iconText: "404", path: "/session/404" }
    ]
  }
];

export default navigations;

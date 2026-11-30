/**
 * Billet 22 - Configuration Firebase. Console Firebase > Parametres du projet >
 * Vos applications > Web (</>) : coller ici les valeurs affichees.
 */
export const firebaseConfig = {
  apiKey:            "AIzaSyBViWJXo_mUoxwfHe671CueT-CSYOk8a8o",
  authDomain:        "examcloud-abb27.firebaseapp.com",
  projectId:         "examcloud-abb27",
  storageBucket:     "examcloud-abb27.firebasestorage.app",
  messagingSenderId: "553984528038",
  appId:             "1:553984528038:web:c3bc9082e081bac23a2e67"
};

/** Faux tant que la configuration est vide : l'application reste alors 100 % locale. */
export function isFirebaseConfigured(): boolean {
  return firebaseConfig.apiKey !== "";
}

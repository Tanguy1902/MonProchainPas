
import { 
  Calculator, Microscope, Code, Brain, Target, MessageCircle, 
  Palette, Lightbulb, GraduationCap, Heart, Clock, Briefcase, 
  Lock, Users, Globe, BookOpen, Smile, PenTool, Layout, 
  TrendingUp, Shield, Zap, Search, Layers, Activity
} from "lucide-react";

export type Theme = "science" | "creativity" | "social" | "business" | "school";

export interface QuestionConfig {
  key: string;
  label: string;
  theme: Theme;
  icon: any;
}

export const themes: Record<Theme, { label: string; color: string; description: string }> = {
  science: {
    label: "Le Labo des Sciences",
    color: "bg-blue-500",
    description: "Exploration, logique et technologies."
  },
  creativity: {
    label: "L'Atelier Créatif",
    color: "bg-purple-500",
    description: "Imagination, design et innovation."
  },
  social: {
    label: "La Place Publique",
    color: "bg-green-500",
    description: "Humain, communication et société."
  },
  business: {
    label: "Le Bureau de Gestion",
    color: "bg-orange-500",
    description: "Organisation, leadership et objectifs."
  },
  school: {
    label: "La Salle de Classe",
    color: "bg-red-500",
    description: "Matières scolaires classiques."
  }
};

export const questions: QuestionConfig[] = [
  // --- SCIENCE & TECH ---
  { key: "logique", label: "Tes amis disent que tu es logique ?", theme: "science", icon: Brain },
  { key: "analyse", label: "Tu aimes analyser des problèmes complexes ?", theme: "science", icon: Search },
  { key: "sciences", label: "Les expériences scientifiques t'amusent ?", theme: "science", icon: Microscope },
  { key: "calcul", label: "Le calcul mental, c'est facile pour toi ?", theme: "science", icon: Calculator },
  { key: "informatique", label: "Tu aimes coder ou comprendre comment marche un ordi ?", theme: "science", icon: Code },
  { key: "technologie", label: "Tu es toujours au courant des dernières actus tech ?", theme: "science", icon: Zap },
  { key: "maths", label: "Les maths, c'est ta matière forte ?", theme: "science", icon: Calculator },
  { key: "physique", label: "Comprendre les lois de l'univers t'intéresse ?", theme: "science", icon: Activity },
  { key: "chimie", label: "Faire des mélanges (chimiques) t'intrigue ?", theme: "science", icon: Microscope },
  { key: "biologie", label: "Le corps humain et la nature te passionnent ?", theme: "science", icon: Activity },
  { key: "abstraction", label: "Tu es à l'aise avec les concepts abstraits ?", theme: "science", icon: Layers },
  { key: "cryptographie", label: "Les codes secrets et la sécurité t'intéressent ?", theme: "science", icon: Lock },
  
  // --- CREATIVITY ---
  { key: "créativité", label: "Tu as tout le temps des nouvelles idées ?", theme: "creativity", icon: Lightbulb },
  { key: "innovation", label: "Tu aimes inventer des choses qui n'existent pas ?", theme: "creativity", icon: TrendingUp },
  { key: "design", label: "L'esthétique et le design sont importants pour toi ?", theme: "creativity", icon: Palette },
  { key: "créativité_extra1", label: "Tu aimes créer (dessin, musique, écriture) ?", theme: "creativity", icon: PenTool },
  { key: "créativité_extra2", label: "Tu as une imagination débordante ?", theme: "creativity", icon: Lightbulb },
  { key: "innovation_extra1", label: "Tu cherches toujours une meilleure façon de faire ?", theme: "creativity", icon: TrendingUp },
  { key: "innovation_extra2", label: "Le changement ne te fait pas peur ?", theme: "creativity", icon: Zap },

  // --- SOCIAL ---
  { key: "communication", label: "Tu aimes parler et échanger avec les gens ?", theme: "social", icon: MessageCircle },
  { key: "pédagogie", label: "Tu aimes expliquer et apprendre aux autres ?", theme: "social", icon: GraduationCap },
  { key: "empathie", label: "Tu ressens facilement les émotions des autres ?", theme: "social", icon: Heart },
  { key: "relation_client", label: "Aider les gens ou les conseiller te plaît ?", theme: "social", icon: Users },
  { key: "travail_equipe", label: "Tu préfères travailler en groupe ?", theme: "social", icon: Users },
  { key: "impact_social", label: "Tu veux un métier qui aide la société ?", theme: "social", icon: Globe },
  { key: "statut_social", label: "La reconnaissance sociale est importante ?", theme: "social", icon: Target },
  { key: "patience", label: "Tu sais rester calme face aux difficultés ?", theme: "social", icon: Smile },
  { key: "patience_extra", label: "Tu peux écouter quelqu'un longtemps sans t'énerver ?", theme: "social", icon: Smile },
  { key: "adaptabilité", label: "Tu t'adaptes facilement à des nouvelles situations ?", theme: "social", icon: Layers },

  // --- BUSINESS & ORG ---
  { key: "terrain", label: "Tu préfères être sur le terrain qu'au bureau ?", theme: "business", icon: Layout },
  { key: "bureau", label: "Un travail de bureau (organisé, calme) te convient ?", theme: "business", icon: Briefcase },
  { key: "précision", label: "Tu es méticuleux et précis dans ce que tu fais ?", theme: "business", icon: Target },
  { key: "statistiques", label: "Analyser des chiffres et des données te plaît ?", theme: "business", icon: TrendingUp },
  { key: "gestion_temps", label: "Tu sais bien gérer ton temps et tes délais ?", theme: "business", icon: Clock },
  { key: "leadership", label: "Tu aimes diriger ou mener un groupe ?", theme: "business", icon: Target },
  { key: "objectif", label: "Tu es très orienté vers les résultats ?", theme: "business", icon: Target },
  { key: "stress_resistance", label: "Le stress ne t'atteint pas facilement ?", theme: "business", icon: Shield },
  { key: "autonomie", label: "Tu préfères travailler seul ou gérer tes projets ?", theme: "business", icon: Users },
  { key: "routine", label: "Avoir une routine bien établie te rassure ?", theme: "business", icon: Clock },
  { key: "mobilité", label: "Tu aimerais un métier où l'on bouge beaucoup ?", theme: "business", icon: Globe },

  // --- SCHOOL & EXTRA ---
  { key: "histoire_geo", label: "L'histoire et la géographie t'intéressent ?", theme: "school", icon: Globe },
  { key: "anglais", label: "Tu aimes l'anglais ou les langues étrangères ?", theme: "school", icon: MessageCircle },
  { key: "francais", label: "Tu es à l'aise en français et en rédaction ?", theme: "school", icon: BookOpen },
  { key: "français_extra1", label: "La littérature t'intéresse ?", theme: "school", icon: BookOpen },
  { key: "informatique_extra1", label: "Tu passes beaucoup de temps sur l'ordinateur ?", theme: "school", icon: Code },
  { key: "informatique_extra2", label: "Tu dépannes souvent tes proches en informatique ?", theme: "school", icon: Code },
  { key: "niveau_etude", label: "Faire de longues études ne te fait pas peur ?", theme: "school", icon: GraduationCap },
  { key: "horizon", label: "Tu as une grande culture générale ?", theme: "school", icon: Globe },
  { key: "mémoire", label: "Tu as une bonne mémoire ?", theme: "school", icon: Brain },
  { key: "esprit_critique", label: "Tu remets souvent les choses en question ?", theme: "school", icon: Search },
];

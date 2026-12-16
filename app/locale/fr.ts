import { fr } from "@nuxt/ui/locale";
import { extendSmartnessLocale } from "./_extend";

export default extendSmartnessLocale(fr, {
	sTopBar: {
		ctaLabel: "Débloquez tout le potentiel",
		makeAWishLabel: "Faire un vœu",
		helpCenterLabel: "Centre de ressources"
	},
	sAppPage: {
		backLabel: "",
		howDoesItWorkLabel: "Comment ça marche?"
	},
	sNavigationProducts: {
		otherSmartProducts: "Autres produits Smartness",
		administration: "Administration"
	},
	sUpsellCard: {
		featuresTitle: "Avec {product}, vous pouvez :",
		activate: "Activer {product}",
		learnMore: "En savoir plus"
	},
	sMultiSelect: {
		search: "Rechercher...",
		selectAll: "Tout sélectionner",
		empty: "Aucun résultat",
		selected: "{n} sélectionnés"
	},
	sActionsGroup: {
		actions: "Actions",
		selected: "{n} sélectionnés"
	},
	sStepper: {
		optional: "Facultatif",
		missingValue: "Valeur manquante"
	},
	sAuthFormCard: {
		brandAlt: "Smartness",
		supportPrompt: "Besoin d'aide ?"
	},
	sSlider: {
		from: "de",
		to: "à"
	},
	sActions: {
		clear: "Effacer",
		today: "Aujourd'hui",
		previous: "Précédent",
		next: "Suivant",
		close: "Fermer",
		retry: "Réessayer"
	},
	sDatePicker: {
		openCalendar: "Ouvrir le calendrier"
	},
	sRangeDatePicker: {
		openCalendar: "Sélectionner une période",
		custom: "Période personnalisée",
		past: "Passé",
		future: "Futur",
		presets: {
			last7Days: "7 derniers jours",
			last30Days: "30 derniers jours",
			thisMonth: "Ce mois-ci",
			last3Months: "3 derniers mois",
			last12Months: "12 derniers mois",
			next7Days: "7 prochains jours",
			next30Days: "30 prochains jours",
			next3Months: "3 prochains mois",
			next6Months: "6 prochains mois",
			next12Months: "12 prochains mois"
		}
	},
	sExitConfirmation: {
		title: "Modifications non enregistrées",
		message: "Vous avez des modifications non enregistrées. Voulez-vous vraiment quitter ?",
		confirm: "Quitter la page",
		cancel: "Rester sur la page"
	},
	sConfirmModal: {
		message: "Êtes-vous sûr ?",
		confirm: "Confirmer",
		cancel: "Annuler",
		actionFailed: "Une erreur s’est produite. Réessayez."
	},
	sTranslatableText: {
		primary: "Principale",
		required: "Obligatoire",
		active: "Active",
		inactive: "Inactive",
		outOfDate: "Obsolète : le texte d'origine a changé",
		manage: "Gérer",
		showMore: "Afficher {n} de plus",
		showLess: "Afficher moins",
		refine: "Réécrire avec l'IA",
		retranslate: "Traduire à nouveau",
		update: "Mettre à jour les traductions avec l'IA",
		translatedNote: "Traduit avec l'IA. Vérifiez-le avant d'enregistrer.",
		refinedNote: "Réécrit avec l'IA. Vérifiez-le avant d'enregistrer.",
		inactiveHint: "Activez-la pour montrer cette traduction ; sinon, les clients lisent le texte en {language}.",
		requiredEmpty: "Ce texte est obligatoire en {language}.",
		staleTitle: "Le texte d'origine a changé",
		staleMessage: "Mettez à jour les traductions de toutes les langues pour que celle-ci corresponde au texte que les clients lisent en {language}.",
		failed: "Ces traductions n'ont pas pu être générées : {languages}.",
		refineFailed: "Le texte n'a pas pu être réécrit.",
		manageTitle: "Gérer les langues",
		manageInfo: "Ce choix est enregistré dans les paramètres de l'entreprise : tous les textes traduits utilisent les mêmes langues.",
		search: "Rechercher une langue",
		selectAll: "Tout sélectionner",
		empty: "Aucune langue trouvée",
		clearAll: "Vider toutes les langues",
		clearAllTitle: "Vider ce texte dans toutes les langues ?",
		clearAllMessage: "Le texte et toutes ses traductions seront supprimés. Cette action est irréversible.",
		clearAllConfirm: "Tout vider",
		characterCount: "{count} / {max} caractères",
		tooLong: "Utilisez au maximum {max} caractères par langue. Trop long : {languages}.",
		tooLongChip: "Trop long",
		outdatedTitle: "Les traductions ne sont pas à jour",
		outdatedMessage: "Vous avez modifié le texte en {language}. Dans les langues sélectionnées, les clients liraient encore le texte précédent.",
		outdatedBack: "Retour à la modification",
		outdatedConfirm: "Mettre à jour et continuer",
		outdatedFailed: "Les traductions n’ont pas pu être mises à jour. Réessayez ou revenez à la modification : rien n’a été enregistré.",
		optional: "(facultatif)",
		fieldsTitle: "Textes en {language}",
		fieldsPrimary: "Langue de départ : modifier un champ rend obsolètes seulement ses propres traductions.",
		fieldsSummary: "Champs à mettre à jour : {n} sur {total}.",
		fieldsUpToDate: "Tous les champs sont à jour.",
		fieldsStale: "Champs à mettre à jour : {n}",
		fieldStale: "Le texte en {language} a changé : ce champ n’est pas à jour.",
		updateField: "Mettre à jour ce champ"
	}
});

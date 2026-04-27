const validationErrors = {
	en: {
		nameErrors: {
			required: "Name is required",
			len: "Too short, name input should be at least 2 characters long",
			chars: "Name can only contain letters, spaces and dashes"
		},
		emailErrors: {
			required: "Email is required",
			invalid: "Please enter a valid email address"
		},
		messageErrors: {
			required: "Message is required",
			len: "Too short, message input should be at least 8 characters long"
		},
		telErrors: {
			required: "Phone number is required",
			invalid: "Please enter a valid phone number"
		}
	},
	de: {
		nameErrors: {
			required: "Name ist erforderlich",
			len: "Zu kurz, die Eingabe des Namens sollte mindestens 2 Zeichen lang sein",
			chars: "Der Name darf nur Buchstaben, Leerzeichen und Bindestriche enthalten"
		},
		emailErrors: {
			required: "E-Mail ist erforderlich",
			invalid: "Bitte geben Sie eine gültige E-Mail Adresse ein"
		},
		messageErrors: {
			required: "Nachricht ist erforderlich",
			len: "Zu kurz, Nachrichteneingabe sollte mindestens 8 Zeichen lang sein"
		},
		telErrors: {
			required: "Telefonnummer ist erforderlich",
			invalid: "Bitte geben Sie eine gültige Telefonnummer ein"
		}
	}
}

export default validationErrors

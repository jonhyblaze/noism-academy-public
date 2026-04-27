const contactsData = {
	ceo: "Angelina Delgado",
	address: "R. Nova de São Mamede 72 A, 1250-173 Lisboa, Portugal",
	email: "hello@noism-hairculture.com",
	website:"https://noism-hairculture.com",
	facebook: "https://www.facebook.com/RastazoepfeHannover",
	instagram: "https://www.instagram.com/noismhairculture",
	whatsApp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
	whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
	flodesk: "https://push.myflodesk.com/atjtdq8sg6",
	flodeskDe: "https://push.myflodesk.com/infobroschuere",
	team: {
		angelina: {
			name: "Angelina",
			tel: process.env.NEXT_PUBLIC_TEAM_TEL_ANGELINA ?? "",
			headshot: "/photos/contacts/angelene.webp"
		},
		gaby: {
			name: "Gaby",
			tel: process.env.NEXT_PUBLIC_TEAM_TEL_GABY ?? "",
			headshot: "/photos/contacts/gabs.webp"
		},
		denny:{
			name: "Denny",
			tel: process.env.NEXT_PUBLIC_TEAM_TEL_DENNY ?? ""
		},
		natalia: {
			name: "Natalia",
			tel: process.env.NEXT_PUBLIC_TEAM_TEL_NATALIA ?? ""
		}
	},
	locations: [{
		country: "Germany",
		name: "NOISM hairculture",
		address: "Baumbachstraße, 5",
		index: "30163 Hannover"
	},
	{
		country: "Portugal",
		name: "flwr.lx",
		address: "Rua Jaime Batalha Reis, 1D",
		index: "1500-679 Lisboa"
	},],
	copyright: "© NOISM ACADEMY. All rights reserved."
}

export default contactsData

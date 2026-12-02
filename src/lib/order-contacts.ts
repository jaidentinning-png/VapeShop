export type OrderContactMethod = 'discord' | 'snapchat' | 'phone' | 'email';

export const shopContacts: Record<OrderContactMethod, string> = {
	discord: 'jai_y.b.s_t',
	snapchat: 'lilngacuh',
	phone: '2265841774',
	email: 'jaidentinning@gmail.com'
};

export const contactMethods: {
	id: OrderContactMethod;
	label: string;
	description: string;
}[] = [
	{ id: 'discord', label: 'Discord', description: 'Copy the shop username and order message.' },
	{
		id: 'snapchat',
		label: 'Snapchat',
		description: 'Open the shop profile and paste your message.'
	},
	{
		id: 'phone',
		label: 'Text message',
		description: 'Open a text draft or copy the order message.'
	},
	{ id: 'email', label: 'Email', description: 'Open a prefilled email draft or copy the message.' }
];

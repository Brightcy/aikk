const RegchargeModuleData = [
    {
        id: 1,
        title: 'Monthly Plan',
        text: '$10/month',
        price: 10,
        or_price: 100 * 1440,
        children: [
            { id: 1, title: 'Best for light or first-time users' },
            { id: 2, title: 'Renew monthly, cancel anytime' },
            { id: 3, title: 'Full access to all AI characters & chat styles' },
            { id: 4, title: 'Private and secure: conversations are visible to you only' }
        ]
    },
    {
        id: 2,
        title: 'Quarterly Plan',
        text: '$29 every 3 months',
        price: 29,
        or_price: 300 * 1440,
        children: [
            { id: 1, title: 'Great value with lower monthly cost' },
            { id: 2, title: 'Seamless 3-month access with uninterrupted usage' },
            { id: 3, title: 'Includes all premium AI chat features and customization options' }
        ]
    },
    {
        id: 3,
        title: 'Annual Plan',
        text: '$119/year',
        price: 119,
        or_price: 900 * 1440,
        children: [
            { id: 1, title: 'Best deal for long-term users (save over 17%)' },
            { id: 2, title: 'One-time payment for 12 months of unlimited chatting' },
            { id: 3, title: 'Priority access to new characters and upcoming features' }
        ]
    }
]

export default RegchargeModuleData
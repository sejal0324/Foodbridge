# FoodBridge AI

**Turn surplus food into someone's next meal.**

FoodBridge AI connects restaurants, hotels and caterers that have surplus food with verified NGOs that feed people across India.

**Live demo: https://app-production-1309ba0b.up.railway.app**

![FoodBridge AI home page](docs/images/home.jpg)

## Try it

Open the [live demo](https://app-production-1309ba0b.up.railway.app/login) and sign in with a demo account. The password for both is `foodbridge1`.

| Sign in as | Email |
|---|---|
| Donor (restaurant) | `spice.garden@demo.foodbridge.local` |
| NGO | `helping.hands@demo.foodbridge.local` |

The first visit after a quiet spell can take a little longer to load. All organisations and figures are sample data.

## How it works

1. A donor lists surplus food.
2. FoodBridge suggests nearby NGOs and explains why each one fits.
3. An NGO requests the food, and the donor approves.
4. At pickup, the donor checks a QR pass and a photo ID.
5. Both sides confirm the quantity. The donor earns reward points, and the NGO pays ₹5 per meal.

It also has a surplus forecast, maps, an AI assistant and an admin area where every organisation is verified.

## Built with

- **Website:** React, TypeScript, Tailwind CSS
- **Server:** Node.js, Express, PostgreSQL with PostGIS
- **AI service:** Python, FastAPI, scikit-learn, OR-Tools

## Run it on your computer

You need Node.js 24, Docker and Python 3.

```bash
npm run setup
npm run dev
```

Then open http://localhost:5173.

## Learn more

[User guide](docs/USER_GUIDE.md) · [Developer guide](docs/DEVELOPER_GUIDE.md) · [Architecture](docs/SYSTEM_ARCHITECTURE.md) · [Deployment](docs/DEPLOYMENT_GUIDE.md)

Made by Sejal Dharamthok.

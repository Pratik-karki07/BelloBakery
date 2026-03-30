// NEW
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.bakedItem.deleteMany();

  // Cakes
  const cakes = await prisma.bakedItem.createMany({
    data: [
      {
        name: "Black Forest Cake",
        description:
          "A rich chocolate sponge layered with whipped cream and cherries.",
        price: 550.0,
        imageUrl: "/cakes/BlackForest.jpg",
      },
      {
        name: "White Forest Cake",
        description:
          "A light vanilla cake with whipped cream and white chocolate, topped with cherries.",
        price: 550.0,
        imageUrl: "/cakes/WhiteForest.jpg",
      },
      {
        name: "Blueberry Cake",
        description:
          "A soft cake filled and topped with sweet-tangy blueberry flavor.",
        price: 800.0,
        imageUrl: "/cakes/Blueberry.jpg",
      },
      {
        name: "Red Velvet Cake",
        description:
          "A smooth, mildly chocolate-flavored red cake with creamy frosting.",
        price: 900.0,
        imageUrl: "/cakes/RedVelvet.jpg",
      },
            {
        name: "ButterScotch Cake",
        description:
          "A sweet cake infused with butterscotch flavor and crunchy caramel bits.",
        price: 700.0,
        imageUrl: "/cakes/ButterScotch.jpg",
      },      {
        name: "Chocolate Cake",
        description:
          "A moist and rich cake made with deep chocolate flavor.",
        price: 700.0,
        imageUrl: "/cakes/Chocolate.jpg",
      },
    ],
  });

  // Pastries
  // const pastries = await prisma.bakedItem.createMany({
  //   data: [
  //     {
  //       name: "Butter Croissant",
  //       description:
  //         "Flaky, golden croissant made with 100% pure European-style butter — perfectly laminated",
  //       price: 4.49,
  //       imageUrl: "/baked-items/pastries/butter-croissant.jpg",
  //     },
  //     {
  //       name: "Almond Danish",
  //       description:
  //         "Soft Danish pastry filled with almond cream, topped with flaked almonds and a light sugar glaze",
  //       price: 5.49,
  //       imageUrl: "/baked-items/pastries/almond-danish.jpg",
  //     },
  //     {
  //       name: "Cinnamon Roll",
  //       description:
  //         "Pillowy soft cinnamon roll swirled with brown sugar and cinnamon, finished with cream cheese icing",
  //       price: 5.99,
  //       imageUrl: "/baked-items/pastries/cinnamon-roll.jpg",
  //     },
  //     {
  //       name: "Chocolate Éclair",
  //       description:
  //         "Crisp choux pastry filled with vanilla pastry cream and dipped in rich dark chocolate glaze",
  //       price: 5.49,
  //       imageUrl: "/baked-items/pastries/chocolate-eclair.jpg",
  //     },
  //     {
  //       name: "Mango Puff Tart",
  //       description:
  //         "Buttery puff pastry shell filled with mango custard and topped with fresh mango slices",
  //       price: 6.49,
  //       imageUrl: "/baked-items/pastries/mango-puff-tart.jpg",
  //     },
  //   ],
  // });

  // // Cookies
  // const cookies = await prisma.bakedItem.createMany({
  //   data: [
  //     {
  //       name: "Classic Chocolate Chip Cookies",
  //       description:
  //         "Thick and chewy cookies loaded with semi-sweet chocolate chips — baked fresh daily",
  //       price: 2.99,
  //       imageUrl: "/baked-items/cookies/chocolate-chip-cookies.jpg",
  //     },
  //     {
  //       name: "Double Chocolate Brownie Cookies",
  //       description:
  //         "Fudgy brownie-style cookies with a crinkled top and melted chocolate chunks throughout",
  //       price: 3.49,
  //       imageUrl: "/baked-items/cookies/brownie-cookies.jpg",
  //     },
  //     {
  //       name: "Matcha White Chocolate Cookies",
  //       description:
  //         "Earthy matcha cookies studded with creamy white chocolate chips for a balanced sweetness",
  //       price: 3.49,
  //       imageUrl: "/baked-items/cookies/matcha-cookies.jpg",
  //     },
  //     {
  //       name: "Snickerdoodle Cookies",
  //       description:
  //         "Soft, buttery cookies rolled in cinnamon sugar with a slight tang from cream of tartar",
  //       price: 2.99,
  //       imageUrl: "/baked-items/cookies/snickerdoodle-cookies.jpg",
  //     },
  //   ],
  // });

  // // Breads
  // const breads = await prisma.bakedItem.createMany({
  //   data: [
  //     {
  //       name: "Sourdough Boule",
  //       description:
  //         "Artisan sourdough loaf with a crisp crust and open crumb, made from a 5-year-old starter",
  //       price: 9.99,
  //       imageUrl: "/baked-items/breads/sourdough-boule.jpg",
  //     },
  //     {
  //       name: "Rosemary Focaccia",
  //       description:
  //         "Thick, pillowy Italian focaccia topped with fresh rosemary, sea salt, and extra virgin olive oil",
  //       price: 8.49,
  //       imageUrl: "/baked-items/breads/rosemary-focaccia.jpg",
  //     },
  //     {
  //       name: "Multigrain Sandwich Loaf",
  //       description:
  //         "Hearty sandwich loaf packed with sunflower seeds, oats, and whole grains",
  //       price: 7.99,
  //       imageUrl: "/baked-items/breads/multigrain-loaf.jpg",
  //     },
  //     {
  //       name: "Garlic Cheese Bread",
  //       description:
  //         "Soft pull-apart bread baked with roasted garlic butter and melted mozzarella",
  //       price: 8.99,
  //       imageUrl: "/baked-items/breads/garlic-cheese-bread.jpg",
  //     },
  //   ],
  // });

  // // Muffins & Cupcakes
  // const muffinsAndCupcakes = await prisma.bakedItem.createMany({
  //   data: [
  //     {
  //       name: "Blueberry Streusel Muffin",
  //       description:
  //         "Jumbo muffin bursting with fresh blueberries and topped with a buttery streusel crumble",
  //       price: 3.99,
  //       imageUrl: "/baked-items/muffins/blueberry-streusel-muffin.jpg",
  //     },
  //     {
  //       name: "Banana Walnut Muffin",
  //       description:
  //         "Moist banana muffin with toasted walnuts and a hint of cinnamon",
  //       price: 3.49,
  //       imageUrl: "/baked-items/muffins/banana-walnut-muffin.jpg",
  //     },
  //     {
  //       name: "Vanilla Funfetti Cupcake",
  //       description:
  //         "Fluffy vanilla cupcake with rainbow sprinkles inside, topped with swirled vanilla buttercream",
  //       price: 4.49,
  //       imageUrl: "/baked-items/cupcakes/funfetti-cupcake.jpg",
  //     },
  //     {
  //       name: "Salted Caramel Cupcake",
  //       description:
  //         "Rich caramel cupcake topped with salted caramel buttercream and a drizzle of caramel sauce",
  //       price: 4.99,
  //       imageUrl: "/baked-items/cupcakes/salted-caramel-cupcake.jpg",
  //     },
  //   ],
  // });

  console.log({
    cakes,
    // pastries,
    // cookies,
    // breads,
    // muffinsAndCupcakes,
  });

  console.log("✅ Seed complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "./setup";
import { products } from "../data/productsData";

/**
 * Seed the Firestore database with products data
 * Creates a "products" collection with product documents
 */
export async function seedProducts() {
  try {
    console.log("🌱 Starting to seed products to Firestore...");

    const productsCollection = collection(db, "products");

    // Check if products already exist to avoid duplicates
    const existingDocs = await getDocs(productsCollection);
    if (existingDocs.docs.length > 0) {
      console.log(
        `⚠️ Collection already has ${existingDocs.docs.length} documents. Skipping seed.`
      );
      return;
    }

    // Add each product to Firestore
    let successCount = 0;
    for (const product of products) {
      try {
        const docRef = await addDoc(productsCollection, {
          details: product.details,
          pricing: product.pricing,
          photos: product.photos,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
        console.log(`✅ Added: ${product.details.name} (${docRef.id})`);
        successCount++;
      } catch (error) {
        console.error(`❌ Error adding ${product.details.name}:`, error);
      }
    }

    console.log(
      `\n🎉 Successfully seeded ${successCount} products to Firestore!`
    );
    return successCount;
  } catch (error) {
    console.error("❌ Error seeding Firestore:", error);
    throw error;
  }
}

/**
 * Get all products from Firestore
 */
export async function getAllProducts() {
  try {
    const productsCollection = collection(db, "products");
    const snapshot = await getDocs(productsCollection);

    const productsArray = snapshot.docs.map((doc) => ({
      docId: doc.id,
      ...doc.data(),
    }));

    return productsArray;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
}

/**
 * Get a product by ID
 */
export async function getProductById(productId: string) {
  try {
    const productsCollection = collection(db, "products");
    const q = query(productsCollection, where("id", "==", productId));
    const snapshot = await getDocs(q);

    if (snapshot.docs.length === 0) {
      return null;
    }

    const doc = snapshot.docs[0];
    return {
      docId: doc.id,
      ...doc.data(),
    };
  } catch (error) {
    console.error("Error fetching product:", error);
    throw error;
  }
}

/**
 * Get products by category
 */
export async function getProductsByCategory(category: string) {
  try {
    const productsCollection = collection(db, "products");
    const q = query(productsCollection, where("category", "==", category));
    const snapshot = await getDocs(q);

    const productsArray = snapshot.docs.map((doc) => ({
      docId: doc.id,
      ...doc.data(),
    }));

    return productsArray;
  } catch (error) {
    console.error("Error fetching products by category:", error);
    throw error;
  }
}

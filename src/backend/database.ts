import { db } from "./setup";
import { type Product } from "../app-pages/ProductDetail";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

/**
 * Fetch a single product by ID from Firestore
 * @param collectionName - The name of the collection to fetch from
 * @param docId - The document ID to fetch
 * @returns The product object or null if not found
 */
export async function getSingleProduct(docId: string): Promise<Product | null> {
  try {
    const docRef = doc(db, "products", docId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data(),
      } as Product;
    } else {
      console.log("Product not found");
      return null;
    }
  } catch (error) {
    console.error("Error fetching product:", error);
    throw error;
  }
}

/**
 * Fetch all products from Firestore, optionally filtered by seller ID
 * @param sellerId - Optional seller ID to filter products by. If not provided, fetches all products
 * @returns Array of products
 */
export async function getAllProducts(sellerId?: string): Promise<Product[]> {
  try {
    let productsQuery;

    if (sellerId) {
      // If sellerId is provided, filter by that specific seller
      productsQuery = query(
        collection(db, "products"),
        where("details.category", "==", "Fresh Fruit"),
        where("details.sellerId", "==", sellerId)
      );
    } else {
      // If no sellerId, fetch all products
      productsQuery = query(
        collection(db, "products"),
        where("details.category", "==", "Fresh Fruit")
      );
    }

    const docsSnapshot = await getDocs(productsQuery);
    const products: Product[] = [];

    docsSnapshot.forEach((doc) => {
      products.push({
        id: doc.id,
        ...doc.data(),
      } as Product);
    });
    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
}

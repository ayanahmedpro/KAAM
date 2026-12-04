import { t as __exportAll } from "./rolldown-runtime-D8jQpDG7.js";
import { a as googleProvider, i as firebaseClientConfig, n as auth, t as app } from "./firebaseAuth-CI3iREhj.js";
import { doc, getDocFromServer, getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// src/firebase.ts
var firebase_exports = /* @__PURE__ */ __exportAll({
	OperationType: () => OperationType,
	app: () => app,
	auth: () => auth,
	db: () => db,
	firebaseClientConfig: () => firebaseClientConfig,
	googleProvider: () => googleProvider,
	handleFirestoreError: () => handleFirestoreError,
	storage: () => storage,
	testConnection: () => testConnection
});
var db = getFirestore(app, firebaseClientConfig.firestoreDatabaseId);
var storage = getStorage(app);
var OperationType = /* @__PURE__ */ function(OperationType) {
	OperationType["CREATE"] = "create";
	OperationType["UPDATE"] = "update";
	OperationType["DELETE"] = "delete";
	OperationType["LIST"] = "list";
	OperationType["GET"] = "get";
	OperationType["WRITE"] = "write";
	return OperationType;
}({});
function handleFirestoreError(error, operationType, path) {
	const errMessage = error instanceof Error ? error.message : String(error);
	if (errMessage.includes("offline") || errMessage.includes("unavailable") || errMessage.includes("network")) {
		console.warn(`Firestore offline warning (${operationType} on ${path || "unknown"}):`, errMessage);
		return;
	}
	const errInfo = {
		error: errMessage,
		authInfo: {
			userId: auth.currentUser?.uid,
			email: auth.currentUser?.email,
			emailVerified: auth.currentUser?.emailVerified,
			isAnonymous: auth.currentUser?.isAnonymous,
			tenantId: auth.currentUser?.tenantId,
			providerInfo: auth.currentUser?.providerData?.map((provider) => ({
				providerId: provider.providerId,
				email: provider.email
			})) || []
		},
		operationType,
		path
	};
	console.error("Firestore Error: ", JSON.stringify(errInfo));
	throw new Error(JSON.stringify(errInfo));
}
var connectionTested = false;
async function testConnection() {
	if (connectionTested) return;
	connectionTested = true;
	try {
		await getDocFromServer(doc(db, "test", "connection"));
	} catch (error) {
		if (error instanceof Error && error.message.includes("the client is offline")) console.error("Please check your Firebase configuration.");
	}
}
export { handleFirestoreError as i, db as n, firebase_exports as r, OperationType as t };

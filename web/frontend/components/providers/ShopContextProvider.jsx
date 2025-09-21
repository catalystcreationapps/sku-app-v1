import { useCallback, useEffect, useState } from "react";
import { ShopContext } from "../../hooks/useShopContext.js";

const ShopContextProvider = ({ children }) => {
    const [shop, setShop] = useState(null);
    const [loading, setLoading] = useState(true);

    const setShopHandler = useCallback(async () => {
        try {
            const res = await fetch("/api/getdetails", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
            });
            const resp = await res.json();
            setShop(resp.shop);
        } catch (error) {
            console.log("Error getting shop details:", error);
        }
    }, []);

    useEffect(() => {
        setShopHandler();
    }, []);

    const sharedState = {
        shop,
        loading,
    };

    return (
        <ShopContext.Provider value={sharedState}>{children}</ShopContext.Provider>
    );
};

export default ShopContextProvider;
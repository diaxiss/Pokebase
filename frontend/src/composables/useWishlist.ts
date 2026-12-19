import { addToWishlist, fetchWishlist, removeFromWishlist } from "../utilities/wishlist";

import type { Card } from "../utilities/interfaces";


export function useWishlist(){

    const add = async (card: Card) => {
        
        card.in_wishlist = true
        const res = await addToWishlist(card)
        if (res?.msg !== 'Success') card.in_wishlist = false
    };

    const remove = async (card: Card) => {

        card.in_wishlist = false

        const res = await removeFromWishlist(card);
        if (res?.msg !== 'Success') 
            card.in_wishlist = true
    };

    const fetch = async(limit: number = 10, offset: number = 0, user_id?: string) => {
        return await fetchWishlist(limit, offset, user_id)
    }

    return {add, remove, fetch}
}
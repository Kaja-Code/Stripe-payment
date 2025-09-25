<?php
//  backend stripe payment controller
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Stripe\Stripe;
use Stripe\Checkout\Session;

class StripeController extends Controller
{
    public function createCheckoutSession(Request $request)
    {
        //stripe secret key
        Stripe::setApiKey(env('STRIPE_SECRET'));

        // hardcode products in backend
        $products = [
            1 => ['name' => 'iPhone', 'price' => 100000],
            2 => ['name' => 'Charger', 'price' => 2500],
            3 => ['name' => 'Samsung S25', 'price' => 200000],
            4 => ['name' => 'Smart Watch', 'price' => 25000],
        ];
        
        //get product id in frontend
        $productId = $request->productId;
        //get product count in frontend
        $quantity = $request->quantity ?? 1;

        //validate product
        if (!isset($products[$productId])) {
            return response()->json(['error' => 'Invalid product'], 400);
        }

        $product = $products[$productId]; //store select product

        //Calls Stripe API to create a Checkout Session.
        $session = Session::create([
            'payment_method_types' => ['card'],
            'line_items' => [[
                'price_data' => [
                    'currency' => 'LKR',
                    'product_data' => ['name' => $product['name']],
                    //Stripe needs amounts in the smallest unit.    1 LKR = 100 cents.
                    'unit_amount' => $product['price'] * 100, 
                ],
                'quantity' => $quantity,
            ]],
            'mode' => 'payment',
            'success_url' => 'http://localhost:5173/success',
            'cancel_url' => 'http://localhost:5173/cancel',
        ]);

        return response()->json(['id' => $session->id]); //sends that ID back to the frontend as JSON.
    }
}

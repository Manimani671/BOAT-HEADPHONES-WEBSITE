import React from 'react'

export default function Footer() {
  return (
    <div>
       <footer class="bg-black-900 text-gray-200 pt-12 pb-8 mt-3 f-wrap" >
  <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
    

  <div>
      <h2 className="text-2xl font-bold mb-4 tracking-tight">Tech Shop</h2>
      <p className="mb-4 text-sm">Leading online destination for affordable fashion, tech, and lifestyle solutions. Shop with confidence, worldwide.</p>
      <div class="flex space-x-3 mt-4">
        <a href="#" class="hover:text-white"><i class="fab fa-facebook-f"></i></a>
        <a href="#" class="hover:text-white"><i class="fab fa-twitter"></i></a>
        <a href="#" class="hover:text-white"><i class="fab fa-instagram"></i></a>
      </div>
    </div>
  
    <div>
      <h3 class="font-semibold mb-3">Quick Links</h3>
      <ul class="space-y-2">
        <li><a href="#" class="hover:underline">Home</a></li>
        <li><a href="#" class="hover:underline">Shop</a></li>
        <li><a href="#" class="hover:underline">FAQ</a></li>
        <li><a href="#" class="hover:underline">Contact</a></li>
      </ul>
    </div>
 
    <div>
      <h3 class="font-semibold mb-3">Customer Service</h3>
      <ul class="space-y-2">
        <li><a href="#" class="hover:underline">Shipping & Returns</a></li>
        <li><a href="#" class="hover:underline">Privacy Policy</a></li>
        <li><a href="#" class="hover:underline">Terms & Conditions</a></li>
        <li><a href="#" class="hover:underline">Order Tracking</a></li>
      </ul>
    </div>

    <div>
      <h3 class="font-semibold mb-3 gap-15">Subscribe</h3>
      <p class="mb-2 text-sm">Sign up for our newsletter to get the latest deals and updates.</p>
      <form class="flex">
        <input type="email" placeholder="Email address" class="w-full rounded-l px-3 py-2 text-gray-800" />
        <button type="submit" class="bg-blue-500 hover:bg-blue-600 text-white rounded-r px-4">Subscribe</button>
      </form>
    </div>
  </div>
  <div class="border-t border-gray-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center text-xs">
    <span>&copy; 2025 ShopEase. All rights reserved.</span>
    <span class="mt-2 md:mt-0">Powered by Mani Tech</span>
  </div>
</footer>

    </div>
  )

}

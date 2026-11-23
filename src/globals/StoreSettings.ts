import type { GlobalConfig } from 'payload'

export const StoreSettings: GlobalConfig = {
  slug: 'store-settings',
  label: 'Store Settings & Support',
  admin: {
    group: 'System',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General & Support',
          fields: [
            {
              name: 'storeName',
              type: 'text',
              required: true,
              defaultValue: 'Dania Artwork & Handmade Crafts',
            },
            {
              name: 'baseCurrency',
              type: 'select',
              required: true,
              defaultValue: 'PKR',
              options: [
                { label: 'Pakistani Rupee (PKR)', value: 'PKR' },
                { label: 'US Dollar (USD)', value: 'USD' },
              ],
            },
            {
              name: 'currencySymbol',
              type: 'text',
              required: true,
              defaultValue: 'Rs.',
            },
            {
              name: 'supportEmail',
              type: 'email',
              required: true,
              defaultValue: 'support@daniaartwork.com',
            },
            {
              name: 'supportPhone',
              type: 'text',
              defaultValue: '+92 300 1234567',
            },
            {
              name: 'enableWhatsAppSupport',
              type: 'checkbox',
              defaultValue: true,
              admin: {
                description: 'Enable floating WhatsApp support widget on storefront.',
              },
            },
            {
              name: 'whatsAppNumber',
              type: 'text',
              defaultValue: '+923001234567',
              admin: {
                condition: (data, siblingData) => Boolean(siblingData?.enableWhatsAppSupport),
              },
            },
          ],
        },
        {
          label: 'Storefront Labels',
          fields: [
            {
              type: 'collapsible',
              label: 'Product Detail Page Microcopy',
              admin: {
                initCollapsed: false,
              },
              fields: [
                {
                  name: 'labelProductStoryHeading',
                  type: 'text',
                  label: 'Product Story Section Heading',
                  defaultValue: 'The story behind this piece',
                  admin: {
                    description: 'Heading displayed above the long story description on product detail pages.',
                  },
                },
                {
                  name: 'labelArtisanalSpecsHeading',
                  type: 'text',
                  label: 'Artisanal Specifications Heading',
                  defaultValue: 'Artisanal specifications',
                  admin: {
                    description: 'Heading displayed above the dimensions/material table on product pages.',
                  },
                },
                {
                  name: 'labelTrustHandmade',
                  type: 'text',
                  label: 'Trust Badge 1: Handmade Craft',
                  defaultValue: '100% handmade artisanal craft',
                },
                {
                  name: 'labelTrustDelivery',
                  type: 'text',
                  label: 'Trust Badge 2: Delivery Guarantee',
                  defaultValue: 'Safe nationwide tracked delivery',
                },
                {
                  name: 'labelTrustGuarantee',
                  type: 'text',
                  label: 'Trust Badge 3: Quality Satisfaction',
                  defaultValue: 'Quality satisfaction guarantee',
                },
                {
                  name: 'labelTrustInquiries',
                  type: 'text',
                  label: 'Trust Badge 4: Bespoke Inquiries',
                  defaultValue: 'Custom bridal & gift inquiries',
                },
                {
                  name: 'labelAddToCart',
                  type: 'text',
                  label: 'Add to Cart Button Label',
                  defaultValue: 'Add to cart',
                },
                {
                  name: 'labelSelectOption',
                  type: 'text',
                  label: 'Select Option / Variation Label',
                  defaultValue: 'Select option',
                },
                {
                  name: 'labelSoldOut',
                  type: 'text',
                  label: 'Sold Out Status Label',
                  defaultValue: 'Sold out',
                },
              ],
            },
            {
              type: 'collapsible',
              label: 'Badges & Inventory Stock Status',
              admin: {
                initCollapsed: false,
              },
              fields: [
                {
                  name: 'labelBadgeNew',
                  type: 'text',
                  label: 'Badge: New Arrival',
                  defaultValue: 'New',
                },
                {
                  name: 'labelBadgeFeatured',
                  type: 'text',
                  label: 'Badge: Featured',
                  defaultValue: 'Featured',
                },
                {
                  name: 'labelBadgeSale',
                  type: 'text',
                  label: 'Badge: Sale Discount',
                  defaultValue: 'Sale',
                },
                {
                  name: 'labelStockReadyToShip',
                  type: 'text',
                  label: 'Stock Status: Ready to Ship',
                  defaultValue: 'Ready to ship',
                },
                {
                  name: 'labelStockMadeToOrder',
                  type: 'text',
                  label: 'Stock Status: Made to Order',
                  defaultValue: 'Made to order',
                },
                {
                  name: 'labelStockUnitsAvailable',
                  type: 'text',
                  label: 'Stock Status: Units In Stock Suffix',
                  defaultValue: 'available in studio stock',
                },
              ],
            },
            {
              type: 'collapsible',
              label: 'Header Search & Navigation Microcopy',
              admin: {
                initCollapsed: false,
              },
              fields: [
                {
                  name: 'labelSearchPlaceholder',
                  type: 'text',
                  label: 'Header Search Placeholder',
                  defaultValue: 'Search creations...',
                },
                {
                  name: 'labelSearchResultsCount',
                  type: 'text',
                  label: 'Search Results Suffix',
                  defaultValue: 'products found',
                },
                {
                  name: 'labelSearchViewAll',
                  type: 'text',
                  label: 'Search View All Matches Link',
                  defaultValue: 'View all matching products in shop',
                },
                {
                  name: 'labelCartButton',
                  type: 'text',
                  label: 'Header My Cart Button',
                  defaultValue: 'My Cart',
                },
              ],
            },
            {
              type: 'collapsible',
              label: 'Cart Drawer & Checkout Microcopy',
              admin: {
                initCollapsed: false,
              },
              fields: [
                {
                  name: 'labelCartHeading',
                  type: 'text',
                  label: 'Cart Drawer Heading',
                  defaultValue: 'Shopping Cart',
                },
                {
                  name: 'labelCartEmptyHeading',
                  type: 'text',
                  label: 'Empty Cart Heading',
                  defaultValue: 'Your Cart is Empty',
                },
                {
                  name: 'labelCartEmptySubtext',
                  type: 'text',
                  label: 'Empty Cart Description',
                  defaultValue: 'Discover our handmade collections of paintings, crochet plushies, and bouquets.',
                },
                {
                  name: 'labelCartSubtotal',
                  type: 'text',
                  label: 'Cart Subtotal Label',
                  defaultValue: 'Subtotal',
                },
                {
                  name: 'labelCartCheckout',
                  type: 'text',
                  label: 'Proceed to Checkout Button Label',
                  defaultValue: 'Proceed to Checkout',
                },
              ],
            },
            {
              type: 'collapsible',
              label: 'Catalog & Shop Sidebar Microcopy',
              admin: {
                initCollapsed: false,
              },
              fields: [
                {
                  name: 'labelCatalogDisciplines',
                  type: 'text',
                  label: 'Sidebar Section: Craft Disciplines',
                  defaultValue: 'Craft disciplines',
                },
                {
                  name: 'labelCatalogCategories',
                  type: 'text',
                  label: 'Sidebar Section: Categories',
                  defaultValue: 'Categories',
                },
                {
                  name: 'labelCatalogAllCreations',
                  type: 'text',
                  label: 'Sidebar Option: All Creations',
                  defaultValue: 'All creations',
                },
                {
                  name: 'labelCatalogNoProducts',
                  type: 'text',
                  label: 'Empty State: No Products Found',
                  defaultValue: 'No products found',
                },
                {
                  name: 'labelCatalogClearFilters',
                  type: 'text',
                  label: 'Empty State: Clear Filters Button',
                  defaultValue: 'Clear filters',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}

=== Secherit Comeback – Win Back Customers for WooCommerce ===
Contributors: oliversech
Tags: woocommerce, customer retention, win back, repeat customers, email marketing
Requires at least: 6.2
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.1.2
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

See which WooCommerce customers are about to stop buying, based on each customer's own rhythm, and win them back with a personal email and coupon.

== Description ==

**Win back WooCommerce customers who stopped buying.** Comeback finds lapsed and at-risk customers, shows who is about to churn and helps you bring them back with a personal re-engagement email and a one-time coupon. A simple way to improve customer retention and get more repeat orders.

Most shops never notice when a regular customer quietly stops buying. Comeback does.

It reads your paid WooCommerce orders and learns how often each customer usually orders. A customer who orders every two weeks is flagged as soon as they are clearly overdue. A customer who orders twice a year is left alone until it actually makes sense to get in touch. No fixed "90 days for everyone" rule.

When someone is overdue, you open their card, see a preview of a short personal email, and send it with one click. Comeback can add a one-time coupon that only works for that customer. If they order again within 30 days, the sale shows up as won back, so you can see exactly what Comeback earned you.

= What you get =

* **See the value at a glance:** how many regular customers are about to stop buying, what they have spent before and what their next orders are usually worth.
* **About to stop buying:** repeat customers who are well past their usual time to order again, sorted by what they are worth, with how many days late they are.
* **Your customers in groups:** loyal, at risk, lost, new and one-time customers, with counts and simple bars.
* **Best customers:** the repeat customers who have spent the most.
* **Key numbers:** how many customers buy again, value per customer, value per order.
* **Personal win-back email:** preview before you send. Uses your WooCommerce email design. Write your own text with tags like {first_name}.
* **One-time coupon:** percentage or fixed amount, single use, locked to the customer's email address, and it expires.
* **Won back:** orders placed within 30 days of an email are counted, so you see the result in money.
* **Dashboard widget:** how many customers are overdue and what you won back this month.
* **CSV export** of any group.
* **Unsubscribe link in every email.** Customers who unsubscribe are never emailed again.
* **In English and Danish.**

= Private by design =

* Everything is calculated on your own website from your WooCommerce orders.
* Nothing is sent to Secherit or any other service, unless you choose to send feedback when you deactivate the plugin. No account, no tracking.
* Supports WordPress' own privacy tools: export and erase personal data, and suggested privacy policy text.
* Works with WooCommerce High-Performance Order Storage (HPOS).

= Good to know =

Win-back emails are marketing emails. Only send them where the law in your country allows it, for example to existing customers about similar products, and respect unsubscribes. Comeback adds the unsubscribe link for you.

Emails are sent with your site's normal email setup. For reliable delivery we recommend an SMTP plugin.

== Installation ==

1. Make sure WooCommerce is installed and active.
2. Install and activate Secherit Comeback.
3. Go to WooCommerce > Comeback. Your orders are read in the background, which takes a few seconds for small shops and a few minutes for large ones.
4. Open "At risk" and click "Win back" next to a customer to preview and send an email.

== Frequently Asked Questions ==

= How does Comeback decide that a customer is at risk? =

It looks at each customer's own average time between orders. By default a customer is at risk when it has been 1.5 times their usual gap since their last order, and never before 21 days. After 4 times the usual gap, or a year, they count as lost. You can change these numbers under Email & settings.

= Which orders are counted? =

Paid orders (processing and completed). Refunds are subtracted. Customers are recognised by billing email, so guest orders count too.

= Does it send emails automatically? =

No. You choose who gets an email and see a preview first. Nothing is sent without you clicking Send.

= Will it slow down my shop? =

No. Comeback only runs in the admin and in the background. Nothing is added to your shop pages.

= What happens to coupons and orders if I delete the plugin? =

Your orders are never changed. Coupons that were already sent keep working until they expire. When you delete the plugin, Comeback removes its own customer table and settings.

= Is it compatible with HPOS? =

Yes.

= Does Comeback send any data to Secherit? =

Only if you choose to. When you deactivate the plugin, an optional feedback form appears. Nothing is sent if you choose "Skip & deactivate". If you choose "Send & deactivate", your selected reason and comment, the plugin, WordPress and PHP versions, your admin language, whether your orders were read and whether Comeback Premium is installed are sent to secherit.dk. Your site address, email address and customer data are not sent. Feedback is used only to improve the plugin.

== Screenshots ==

1. Overview with key numbers, customers about to stop buying and customer groups.
2. Customers about to stop buying, with their usual rhythm and how late they are.
3. Preview of the personal win-back email before sending.
4. Email and coupon settings.
5. Preview of Comeback Premium, calculated from your own orders.

== External services ==

This plugin connects to one external service, and only when you choose to.

**Secherit deactivation feedback.** When you deactivate the plugin, an optional feedback form appears. Only if you click "Send & deactivate", the plugin sends your selected reason and any comment you typed, the plugin version, WordPress and PHP versions, your admin language, whether your orders had been read and whether Comeback Premium is installed to https://secherit.dk/wp-json/secherit-feedback/v1/deactivation. Your site address, email address and customer data are never sent. Nothing is sent if you choose "Skip & deactivate".
This service is provided by Secherit: [Terms and Conditions](https://secherit.dk/terms-and-conditions/), [Privacy Policy](https://secherit.dk/privacy-policy/).

Everything else, including all customer numbers and emails, is calculated and sent from your own website. Emails are sent through your site's own mail setup.

== Changelog ==

= 1.1.2 =
* Improvement: database queries use WordPress's safe table-name placeholder.

= 1.1.1 =
* Fix: a test email sent to the shop owner no longer contains the customer's unsubscribe link.
* Fix: amounts such as "100 kr." at the end of a sentence no longer show a double full stop.

= 1.1.0 =
* New: the overview shows how many regular customers are about to stop buying, what they have spent and what their next orders are usually worth.
* New: Danish translation.
* New: read-only preview of Comeback Premium, calculated from your own orders. Nothing is sent.
* New: optional feedback form when the plugin is deactivated. Nothing is sent unless you choose to send it.
* Improved: security checks on every admin form, following WordPress coding standards.

= 1.0.0 =
* First release.

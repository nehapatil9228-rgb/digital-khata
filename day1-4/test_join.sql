SELECT customers.customer_name,
transactions.amount FROM customers
INNER JOIN transactions
ON customers.id =
transactions.customer_id
WHERE amount > 30;

SELECT customers.customer_name,
transactions.amount FROM customers
INNER JOIN transactions
ON customers.id =
transactions.customer_id
WHERE item_name = 'milk';

SELECT customers.customer_name,
transactions.amount FROM customers
INNER JOIN transactions
ON customers.id =
transactions.customer_id
ORDER BY amount DESC;

SELECT customers.customer_name,
transactions.amount FROM customers
INNER JOIN transactions
ON customers.id =
transactions.customer_id
ORDER BY transactions.amount DESC LIMIT 1;
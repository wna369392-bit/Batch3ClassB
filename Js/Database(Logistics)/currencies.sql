CREATE TABLE currencies (
    id SERIAL PRIMARY KEY,
    currency_code VARCHAR(3) NOT NULL UNIQUE,
    currency_name VARCHAR(100) NOT NULL,
    symbol VARCHAR(10),
    is_active BOOLEAN NOT NULL DEFAULT TRUE
);

INSERT INTO currencies
    (currency_code, currency_name, symbol)
VALUES
    ('MMK', 'Myanmar Kyat', 'K'),
    ('THB', 'Thai Baht', '฿'),
    ('SGD', 'Singapore Dollar', 'S$'),
    ('USD', 'US Dollar', '$'),
    ('JPY', 'Japanese Yen', '¥'),
    ('KRW', 'South Korean Won', '₩');

    select * from currencies;
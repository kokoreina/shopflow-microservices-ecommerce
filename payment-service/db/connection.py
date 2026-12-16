import os
from psycopg_pool import ConnectionPool
from psycopg.rows import dict_row

pool_timeout = 30
pool = ConnectionPool(
    os.environ["DATABASE_URL"],
    timeout=pool_timeout,
    open=False,
    kwargs={"row_factory": dict_row},
)

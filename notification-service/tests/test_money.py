from utils.money import dollars


def test_zero():
    assert dollars(0) == "$0.00"

from utils.email import normalize


def test_case():
    assert normalize(" A@B.Co ") == "a@b.co"

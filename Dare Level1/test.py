from dares.dare1 import remove_dup
from dares.dare2 import palindrome
from dares.dare3 import find_max, find_min
from dares.dare4 import get_length


def test_dare1():
    assert remove_dup([1, 2, 2, 3]) == [1, 2, 3]
    assert remove_dup([]) == []
    assert remove_dup([5]) == [5]
    assert remove_dup([1, "1", 1, "a", "a"]) == [1, "1", "a"]
    assert remove_dup(["a", "a", " b ", "b", " b "]) == ["a", " b ", "b"]
    assert remove_dup([7, 7, 7, 7]) == [7]


def test_dare2():
    assert palindrome("radar") == True
    assert palindrome("hello") == False
    assert palindrome(121) == True
    assert palindrome("") == True


def test_dare3():
    arr = [3, 1, 9, 2]
    assert find_max(arr) == 9
    assert find_min(arr) == 1

    try:
        find_max([])
        assert False
    except IndexError:
        assert True

    assert find_max([5]) == 5
    assert find_min([5]) == 5

    try:
        find_max([1, "2", 3])
        assert False
    except TypeError:
        assert True

    arr = [float(x.strip()) for x in [" 1 ", " 2", "3 "]]
    assert find_max(arr) == 3.0
    assert find_min(arr) == 1.0

    arr = [4, 4, 4, 4]
    assert find_max(arr) == 4
    assert find_min(arr) == 4


def test_dare4():
    assert get_length("hello") == 5
    assert get_length("") == 0
    assert get_length("   ") == 3
    assert get_length("1234") == 4


if __name__ == "__main__":
    test_dare1()
    test_dare2()
    test_dare3()
    test_dare4()
    print("All tests passed successfull")

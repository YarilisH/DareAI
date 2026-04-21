def palindrome(value):
    s = str(value)
    return s == s[::-1]


def run():
    user_input = input("Enter a string or number: ")
    if palindrome(user_input):
        print("It is a palindrome")
    else:
        print("It is not a palindrome")

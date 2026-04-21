def get_length(value):
    count = 0
    for _ in value:
        count += 1
    return count


def run():
    user_input = input("Enter a string or number: ")
    length = get_length(str(user_input))
    print("Length:", length)

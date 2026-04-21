import dares.dare1 as d1
import dares.dare2 as d2
import dares.dare3 as d3
import dares.dare4 as d4


def main():
    while True:
        print("\n AI Challenges")
        print("1. Remove Duplicates")
        print("2. Palindrome Checker")
        print("3. Max/Min Finder")
        print("4. String Length")
        print("5. Exit")

        choice = input("Choose an option: ")

        if choice == "1":
            d1.run()
        elif choice == "2":
            d2.run()
        elif choice == "3":
            d3.run()
        elif choice == "4":
            d4.run()
        elif choice == "5":
            print("Goodbye!")
            break
        else:
            print("Invalid option")


if __name__ == "__main__":
    main()

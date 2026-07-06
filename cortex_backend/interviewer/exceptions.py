class AlreadyCompleted(Exception):
    """Exception raised when trying to start an interview that has already been completed."""
    def __init__(self, message="Interview already completed"):
        self.message = message
        super().__init__(self.message)

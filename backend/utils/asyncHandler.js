export default async (fn) => (req, res, next) => {
    fn(req, res, next).catch(next);
}
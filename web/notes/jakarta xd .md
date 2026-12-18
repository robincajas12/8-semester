# jakarta
POJO+Basado en HTTP
soporte a json, xml
integracion con cdi,json-g y json-p
client api estandar
container examples:
Glashfish, wildfly, openlibery.
app: rest
unidad.jar
de puede desplegar en (Glashfish, wildfly, openlibery.)
osea el codigo es indeèndiente del **container**
Java Se devemos isntanciar el contenedor de JAX-RS
el contenedor debe manejar http + rest
dependencias
jax-rs y un dependencia de http
los contenedores incluyen un servidor http
En java se dependemos de Jaxrs, Resteasy, (weld, hibernate)
cdi, jpa
esto debe estar en modo runtime
copilacion es probide, y modo implementacion
errror: poner dependencias, y al pasar al servidor, elcontenedor tiene dependencias no compatibles,
solucion, usar modo implementacion(verificar si es cierto)
# caracteristicas,
asyncronismo,
server-sent events SEE
filtros e interceptores,
validation con bean valitation,
@Context para acceso al runtime
como parametro o como variable de instancia, cual es la diferencia(investigar)

@Post
void insert(Post post, @Context HttpServerRequest, @Context HttpServerResponse){

}
no se recomienta usar esto, porque estamos haciendo que nuestra impemetnacion dependa de esas interafaces osea HTTP
@Head(name=".....") : investigar que es, 
no se recomienda pero es bueno mencionar

- intercptor, algo que hace algo al inicio o al final, en este caso un interceptor, ahce algo antes de una peticion y despeus de hacer una peticion

@NotNull no puede venir nulo vs @NotBlank no blanco


@PATH() generalmente en la clase va
@GET
@POST
@DELETE
@PUT
@HEAD para  metadatos
@OPTIONS 

- hacer tutorial 101 de cada uno

- todas vienen con jakarta rest
@PathParam
@QueryParam
@FormParam
@HeaderParam
@CookieParam
@MatrixParam 
@Context
@DefaultValue
hacer tutorial 101 de cada uno
Expresiones regulares en con estas etiquetas


@Produces que formato devuelve example MediaType.APPLICATION_JSON
@Consumes que formato la api puede aceptar

Response class
public Response createCustomer(Customer customer){} para que sirve el response

Response.ok(customer).build()
Response.created(URI.create("customer/123")).entity(customer).build()
Response,noContent().build()
Response.status(Status.NOT_FOUND).build
Response.status(Satays.BAD_REQUEST).entity("Invalidad data").build()
Response.ok(customer).header("X-custom-header", "value").build() ejemplo mandar las exepciones del java como encabecera
el token jwt se manda en un header


# MediaType 
.APPPLITACION_JSON
.            _XML
. TEXT_PLAIN
.     _ HTML
.MULTIPART_FORM_DATA


WebAppicationExeption(...)
...> Response status
NotFoundException
BadRequest..
ForbiddenEX.
Not AutorizedEception
InternalServerException
ServiceUnavailableExeption
ve laequivalencia a cada codigo  400 / 500
@Provider
CustomExeption implements ExetpionMapper<CustomExption> // tutorial de como crear una exception

Ver que es un provider


@AppicaltionPath("Api")
class App exntesion Appliation{
  @Override
  public Set<Class<?>> getClasses(){
    Set<Class<?>> classes= ...
    classes.add(Api.class)
    ..
    ..
    classes.add(provuder.ckass)
  
  } cuando es app SE cambiamos esto y retornar las lclases que tienen un serivcio rest y listar proveedores de contenido
  con sistema EE esto es automaatico
  
}

web.xml opcional
<web-app>
 <servlet> -name, mapping url pattern etc
 
<web-app>

tutorial de cuando se usa esto




